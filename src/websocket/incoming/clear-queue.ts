import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { runAndRespond } from "./respond";

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.CLEAR_QUEUE>) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.clearQueue(), undefined, "Failed to clear the queue");
}

export const ClearQueueAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.CLEAR_QUEUE,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
