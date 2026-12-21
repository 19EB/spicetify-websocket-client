import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { runAndRespond } from "./respond";

// Jump to the start of the track first, so back() always goes to the previous song
// instead of restarting the current one.
async function playPreviousSong() {
    await Player.skipBack(99999999);
    await Player.back();
}

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.PREVIOUS_SONG>) {
    return runAndRespond(websocketClient, websocketMessage, playPreviousSong, undefined, "Failed to go to the previous song");
}

export const PreviousSongAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.PREVIOUS_SONG,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
