import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { runAndRespond } from "./respond";

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.TOGGLE_SHUFFLE>) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.toggleShuffle(), undefined, "Failed to toggle shuffle");
}

export const ToggleShuffleAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.TOGGLE_SHUFFLE,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
