import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { rejectRequest, runAndRespond } from "./respond";
import { safeParseUri } from "./util";

type RemoveFromQueueUriPayload = {
    uri?: string;
}

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.REMOVE_FROM_QUEUE_URI>) {
    const uri = websocketMessage.payload.uri;
    const trackUri = typeof uri === "string" ? safeParseUri(uri) : null;

    if (typeof uri !== "string" || trackUri?.type !== "track") {
        rejectRequest<RemoveFromQueueUriPayload>(websocketClient, websocketMessage,
            `Failed to remove URI: ${uri}. Invalid Spotify track URI.`, { uri });
        return;
    }

    return runAndRespond<RemoveFromQueueUriPayload>(websocketClient, websocketMessage, () => Player.removeFromQueue([{ uri }]), { uri }, `Failed to remove URI ${uri}`);
}

export const RemoveFromQueueUriAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.REMOVE_FROM_QUEUE_URI,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
