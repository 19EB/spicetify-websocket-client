import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { runAndRespond } from "./respond";

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.BACK>) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.back(), undefined, "Failed to go back");
}

export const BackAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.BACK,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
