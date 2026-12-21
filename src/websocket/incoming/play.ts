import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { runAndRespond } from "./respond";

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.PLAY>) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.play(), undefined, "Failed to play");
}

export const PlayAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.PLAY,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
