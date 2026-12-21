import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { runAndRespond } from "./respond";

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.TOGGLE_REPEAT>) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.toggleRepeat(), undefined, "Failed to toggle repeat");
}

export const ToggleRepeatAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.TOGGLE_REPEAT,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
