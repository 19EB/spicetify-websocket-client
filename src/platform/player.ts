// Drop-in replacement for Spicetify.Player, built on services resolved from Spotify's
// own registry. Behaviour mirrors Spicetify's wrapper so existing handlers keep working,
// except that setMute uses Spotify's MuteHelper service (Spicetify clicks a DOM node,
// which cannot work headless) and getVolume reads getVolumeInternal() (the _volume field
// Spicetify reads is legacy, and getVolume() is async on current clients).

import { getService } from "./registry";
import type {
  HistoryApi,
  LibraryApi,
  MuteHelper,
  PlaybackApi,
  PlayerApi,
  PlayerEvent,
  PlayerState,
  QueueApi,
  Unsubscribe,
} from "./types";

const playerApi = (): PlayerApi => getService<PlayerApi>("PlayerAPI");
const playbackApi = (): PlaybackApi => getService<PlaybackApi>("PlaybackAPI");
const libraryApi = (): LibraryApi => getService<LibraryApi>("LibraryAPI");
const queueApi = (): QueueApi => {
  const queue = playerApi()._queue;
  if (!queue) throw new Error("Spotify's queue service is not available");
  return queue;
};

const DEFAULT_SKIP_MS = 15_000;
const REPEAT_MODES = 3;

// Events we synthesise by diffing consecutive `update` payloads. Any other name is
// forwarded to Spotify's native emitter, which is how queue_update keeps working.
const DERIVED_EVENTS = ["songchange", "onplaypause", "onprogress"] as const;
type DerivedEvent = (typeof DERIVED_EVENTS)[number];

const isDerived = (type: string): type is DerivedEvent =>
  (DERIVED_EVENTS as readonly string[]).includes(type);

type Listener = (event: PlayerEvent) => void;

const derivedListeners = new Map<DerivedEvent, Set<Listener>>();
const nativeHandles = new Map<string, Map<Listener, Unsubscribe>>();

let updateSubscription: Unsubscribe | null = null;
let lastState: PlayerState | null = null;

const emit = (type: DerivedEvent, data: PlayerState) => {
  const listeners = derivedListeners.get(type);
  if (!listeners) return;
  for (const listener of listeners) {
    try {
      listener({ type, data });
    } catch (error) {
      console.error(`Player event listener for "${type}" threw`, error);
    }
  }
};

const onUpdate = (event: PlayerEvent) => {
  const next = event?.data;
  if (!next) return;
  const previous = lastState;
  lastState = next;

  if (!previous) return; // first payload establishes the baseline only

  // playbackId changes each time a track starts, so a replay of the same track
  // (repeat one, or picking it again) also counts as a song change.
  const trackChanged = previous.item?.uri !== next.item?.uri;
  const restarted = !!previous.playbackId && !!next.playbackId && previous.playbackId !== next.playbackId;
  if (trackChanged || restarted) emit("songchange", next);
  if (previous.isPaused !== next.isPaused) emit("onplaypause", next);
  if (previous.positionAsOfTimestamp !== next.positionAsOfTimestamp) emit("onprogress", next);
};

const ensureUpdateSubscription = () => {
  if (updateSubscription) return;
  lastState = playerApi()._state ?? null;
  updateSubscription = playerApi().getEvents().addListener("update", onUpdate);
};

export const Player = {
  get data(): PlayerState {
    return playerApi()._state;
  },

  get origin(): PlayerApi {
    return playerApi();
  },

  play(): Promise<void> {
    return playerApi().resume();
  },

  pause(): Promise<void> {
    return playerApi().pause();
  },

  togglePlay(): Promise<void> {
    return Player.isPlaying() ? Player.pause() : Player.play();
  },

  isPlaying(): boolean {
    return !playerApi()._state.isPaused;
  },

  next(): Promise<void> {
    return playerApi().skipToNext();
  },

  back(): Promise<void> {
    return playerApi().skipToPrevious();
  },

  skipForward(byMs: number = DEFAULT_SKIP_MS): Promise<void> {
    return playerApi().seekForward(byMs);
  },

  skipBack(byMs: number = DEFAULT_SKIP_MS): Promise<void> {
    return playerApi().seekBackward(byMs);
  },

  // A non-integer value in 0..1 is a fraction of the track, anything else is absolute
  // milliseconds, matching Spicetify.
  seek(position: number): Promise<void> {
    const { duration } = playerApi()._state;
    const target =
      !Number.isInteger(position) && position >= 0 && position <= 1
        ? Math.round(position * duration)
        : position;
    return playerApi().seekTo(target);
  },

  async playUri(uri: string, context: unknown = {}, options: unknown = {}): Promise<void> {
    return playerApi().play({ uri }, context, options);
  },

  getProgress(): number {
    const state = playerApi()._state;
    const elapsed = state.isPaused ? 0 : Date.now() - state.timestamp;
    return elapsed + state.positionAsOfTimestamp;
  },

  getProgressPercent(): number {
    const { duration } = playerApi()._state;
    return duration ? Player.getProgress() / duration : 0;
  },

  getDuration(): number {
    return playerApi()._state.duration;
  },

  getVolume(): number {
    return playbackApi().getVolumeInternal();
  },

  setVolume(level: number): Promise<void> {
    return playbackApi().setVolume(level);
  },

  increaseVolume(): Promise<void> {
    return playbackApi().raiseVolume();
  },

  decreaseVolume(): Promise<void> {
    return playbackApi().lowerVolume();
  },

  // A zero level counts as muted however it was set, matching Spicetify. Note this can
  // disagree with the MuteHelper's own flag if the level was dragged to zero by hand.
  getMute(): boolean {
    return Player.getVolume() === 0;
  },

  setMute(muted: boolean): Promise<void> {
    return playbackApi().getMuteHelper().setMuted(muted);
  },

  toggleMute(): Promise<void> {
    return Player.setMute(!Player.getMute());
  },

  getMuteHelper(): MuteHelper {
    return playbackApi().getMuteHelper();
  },

  getShuffle(): boolean {
    return playerApi()._state.shuffle;
  },

  setShuffle(enabled: boolean): Promise<void> {
    return playerApi().setShuffle(enabled);
  },

  toggleShuffle(): Promise<void> {
    return playerApi().setShuffle(!playerApi()._state.shuffle);
  },

  getRepeat(): number {
    return playerApi()._state.repeat;
  },

  setRepeat(mode: number): Promise<void> {
    return playerApi().setRepeat(mode);
  },

  toggleRepeat(): Promise<void> {
    return playerApi().setRepeat((playerApi()._state.repeat + 1) % REPEAT_MODES);
  },

  // Read from track metadata so the call stays synchronous, matching Spicetify.
  // Use isHearted() for an authoritative check.
  getHeart(): boolean {
    const item = playerApi()._state.item;
    return item?.metadata?.["collection.in_collection"] === "true";
  },

  async isHearted(uri?: string): Promise<boolean> {
    const target = uri ?? playerApi()._state.item?.uri;
    if (!target) return false;
    const [contained] = await libraryApi().contains(target);
    return Boolean(contained);
  },

  async setHeart(hearted: boolean): Promise<void> {
    const uri = playerApi()._state.item?.uri;
    if (!uri) throw new Error("No track is currently playing");
    const request = { uris: [uri] };
    await (hearted ? libraryApi().add(request) : libraryApi().remove(request));
  },

  toggleHeart(): Promise<void> {
    return Player.setHeart(!Player.getHeart());
  },

  addEventListener(type: string, listener: Listener): void {
    if (isDerived(type)) {
      ensureUpdateSubscription();
      let listeners = derivedListeners.get(type);
      if (!listeners) {
        listeners = new Set();
        derivedListeners.set(type, listeners);
      }
      listeners.add(listener);
      return;
    }

    const unsubscribe = playerApi().getEvents().addListener(type, listener);
    let handles = nativeHandles.get(type);
    if (!handles) {
      handles = new Map();
      nativeHandles.set(type, handles);
    }
    handles.set(listener, unsubscribe);
  },

  removeEventListener(type: string, listener: Listener): void {
    if (isDerived(type)) {
      derivedListeners.get(type)?.delete(listener);
      // Once nothing listens to any derived event, drop our own subscription to Spotify too.
      const anyLeft = [...derivedListeners.values()].some((set) => set.size > 0);
      if (!anyLeft && updateSubscription) {
        updateSubscription();
        updateSubscription = null;
        lastState = null;
      }
      return;
    }
    const handles = nativeHandles.get(type);
    const unsubscribe = handles?.get(listener);
    if (unsubscribe) {
      unsubscribe();
      handles?.delete(listener);
    }
  },

  addToQueue(tracks: Spicetify.ContextTrack[]): Promise<void> {
    return queueApi().addToQueue(tracks);
  },

  removeFromQueue(tracks: Spicetify.ContextTrack[]): Promise<void> {
    return queueApi().removeFromQueue(tracks);
  },

  clearQueue(): Promise<void> {
    return playerApi().clearQueue();
  },

  formatTime(ms: number): string {
    let seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    seconds -= minutes * 60;
    return `${minutes}:${seconds > 9 ? "" : "0"}${seconds}`;
  },
};

export const Platform = {
  get PlayerAPI(): PlayerApi {
    return playerApi();
  },
  get PlaybackAPI(): PlaybackApi {
    return playbackApi();
  },
  get LibraryAPI(): LibraryApi {
    return libraryApi();
  },
  get History(): HistoryApi {
    return getService<HistoryApi>("History");
  },
};
