import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { runAndRespond } from "./respond";

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.INCREASE_VOLUME>) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.increaseVolume(), undefined, "Failed to increase volume");
}

export const IncreaseVolumeAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.INCREASE_VOLUME,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
