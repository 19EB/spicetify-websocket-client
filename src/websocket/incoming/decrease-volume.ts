import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { runAndRespond } from "./respond";

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.DECREASE_VOLUME>) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.decreaseVolume(), undefined, "Failed to decrease volume");
}

export const DecreaseVolumeAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.DECREASE_VOLUME,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
