import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { rejectRequest, runAndRespond } from "./respond";
import { safeParseUri, spotifyUrlToUri } from "./util";

type AddToQueueUrlPayload = {
    url?: string;
}

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.ADD_TO_QUEUE_URL>) {
    const url = websocketMessage.payload.url;
    const uri = typeof url === "string" ? spotifyUrlToUri(url) : null;

    if (uri === null || safeParseUri(uri)?.type !== "track") {
        rejectRequest<AddToQueueUrlPayload>(websocketClient, websocketMessage,
            `Failed to queue URL: ${url}. Invalid Spotify track URL.`, { url });
        return;
    }

    return runAndRespond<AddToQueueUrlPayload>(websocketClient, websocketMessage, () => Player.addToQueue([{ uri }]), { url }, `Failed to queue URL ${url}`);
}

export const AddToQueueUrlAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.ADD_TO_QUEUE_URL,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
