import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { runAndRespond } from "./respond";

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.PAUSE>) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.pause(), undefined, "Failed to pause");
}

export const PauseAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.PAUSE,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
