import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { runAndRespond } from "./respond";

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.TOGGLE_MUTE>) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.toggleMute(), undefined, "Failed to toggle mute");
}

export const ToggleMuteAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.TOGGLE_MUTE,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
