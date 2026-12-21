import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { runAndRespond } from "./respond";

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.TOGGLE_HEART>) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.toggleHeart(), undefined, "Failed to toggle heart");
}

export const ToggleHeartAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.TOGGLE_HEART,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
