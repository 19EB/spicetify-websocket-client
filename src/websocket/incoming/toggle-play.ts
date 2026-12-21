import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { runAndRespond } from "./respond";

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.TOGGLE_PLAY>) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.togglePlay(), undefined, "Failed to toggle play");
}

export const TogglePlayAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.TOGGLE_PLAY,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
