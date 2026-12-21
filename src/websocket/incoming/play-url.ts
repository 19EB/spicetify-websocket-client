import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { rejectRequest, runAndRespond } from "./respond";
import { safeParseUri, spotifyUrlToUri } from "./util";

type PlayUrlPayload = {
    url?: string;
}

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.PLAY_URL>) {
    const url = websocketMessage.payload.url;
    const uri = typeof url === "string" ? spotifyUrlToUri(url) : null;

    if (uri === null || safeParseUri(uri)?.type !== "track") {
        rejectRequest<PlayUrlPayload>(websocketClient, websocketMessage,
            `Failed to play URL: ${url}. Invalid Spotify track URL.`, { url });
        return;
    }

    return runAndRespond<PlayUrlPayload>(websocketClient, websocketMessage, () => Player.playUri(uri), { url }, `Failed to play URL ${url}`);
}

export const PlayUrlAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.PLAY_URL,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
