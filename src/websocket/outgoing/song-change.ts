import { WebsocketClient } from "../client";
import { WEBSOCKET_OUTGOING_EVENT_TYPE, WebsocketEvent } from "./types";
import { PlayerTrack } from "./types";
import { toPlayerTrack } from "../incoming/util";
import { Player } from "../../platform";

const handleSongChange = (websocketClient: WebsocketClient) => {

  const currentItem = Player.data?.item ?? undefined;
  const currentTrack = toPlayerTrack(currentItem);

  if (!currentTrack) {
    console.warn('No current track data available');
    return;
  }

  const objectToSend: WebsocketEvent<PlayerTrack> = {
    eventName: WEBSOCKET_OUTGOING_EVENT_TYPE.SONG_CHANGED,
    payload: currentTrack,
  };
  
  websocketClient.sendWebsocketMessage(objectToSend);
}

// Returns a function that removes the listener again.
export const registerSongChangeListener = (websocketClient: WebsocketClient) => {
  const listener = () => handleSongChange(websocketClient);
  Player.addEventListener("songchange", listener);
  return () => Player.removeEventListener("songchange", listener);
}