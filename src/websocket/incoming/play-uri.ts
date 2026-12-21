import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { rejectRequest, runAndRespond } from "./respond";
import { safeParseUri } from "./util";

type PlayUriPayload = {
    uri?: string;
}

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.PLAY_URI>) {
    const uri = websocketMessage.payload.uri;
    const trackUri = typeof uri === "string" ? safeParseUri(uri) : null;

    if (typeof uri !== "string" || trackUri?.type !== "track") {
        rejectRequest<PlayUriPayload>(websocketClient, websocketMessage,
            `Failed to play URI: ${uri}. Invalid Spotify track URI.`, { uri });
        return;
    }

    return runAndRespond<PlayUriPayload>(websocketClient, websocketMessage, () => Player.playUri(uri), { uri }, `Failed to play URI ${uri}`);
}

export const PlayUriAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.PLAY_URI,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
