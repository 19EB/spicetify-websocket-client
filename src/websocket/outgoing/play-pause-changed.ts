import { WebsocketClient } from "../client";
import { WEBSOCKET_OUTGOING_EVENT_TYPE, WebsocketEvent } from "./types";
import { Player } from "../../platform";

type PlayPauseChangedPayload = {
    isPlaying: boolean;
};

const handlePlayPauseChange = (websocketClient: WebsocketClient) => {
    const payload: PlayPauseChangedPayload = {
        isPlaying: Player.isPlaying(),
    };

    const message: WebsocketEvent<PlayPauseChangedPayload> = {
        eventName: WEBSOCKET_OUTGOING_EVENT_TYPE.PLAY_PAUSE_CHANGED,
        payload
    };

    websocketClient.sendWebsocketMessage(message);
};

// Returns a function that removes the listener again.
export const registerPlayPauseChangeListener = (websocketClient: WebsocketClient) => {
    const listener = () => handlePlayPauseChange(websocketClient);
    Player.addEventListener("onplaypause", listener);
    return () => Player.removeEventListener("onplaypause", listener);

};