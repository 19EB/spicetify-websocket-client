import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { rejectRequest, runAndRespond } from "./respond";
import { safeParseUri, spotifyUrlToUri } from "./util";

type RemoveFromQueueUrlPayload = {
    url?: string;
}

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.REMOVE_FROM_QUEUE_URL>) {
    const url = websocketMessage.payload.url;
    const uri = typeof url === "string" ? spotifyUrlToUri(url) : null;

    if (uri === null || safeParseUri(uri)?.type !== "track") {
        rejectRequest<RemoveFromQueueUrlPayload>(websocketClient, websocketMessage,
            `Failed to remove URL: ${url}. Invalid Spotify track URL.`, { url });
        return;
    }

    return runAndRespond<RemoveFromQueueUrlPayload>(websocketClient, websocketMessage, () => Player.removeFromQueue([{ uri }]), { url }, `Failed to remove URL ${url}`);
}

export const RemoveFromQueueUrlAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.REMOVE_FROM_QUEUE_URL,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
