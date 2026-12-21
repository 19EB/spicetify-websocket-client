import { WebsocketClient } from "../client";
import { observeValue } from "../../observers/observe-value";
import { WEBSOCKET_OUTGOING_EVENT_TYPE, WebsocketEvent } from "./types";
import { Player } from "../../platform";

type VolumeChangedPayload = {
  level: number;
};

const sendVolume = (websocketClient: WebsocketClient, level: number) => {
  const message: WebsocketEvent<VolumeChangedPayload> = {
    eventName: WEBSOCKET_OUTGOING_EVENT_TYPE.VOLUME_CHANGED,
    payload: { level },
  };
  websocketClient.sendWebsocketMessage(message);
};

// Returns a function that stops watching the volume again.
export const registerVolumeChangeListener = (websocketClient: WebsocketClient) => {
  return observeValue<number>({
    read: () => Player.getVolume(),
    emitInitial: false,
    debounceMs: 600,
    onChange: (level) => sendVolume(websocketClient, level),
  });
};
