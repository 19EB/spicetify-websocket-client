import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { runAndRespond } from "./respond";

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.NEXT_SONG>) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.next(), undefined, "Failed to skip to the next song");
}

export const NextSongAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.NEXT_SONG,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
