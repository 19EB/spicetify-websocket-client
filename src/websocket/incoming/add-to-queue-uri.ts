import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { rejectRequest, runAndRespond } from "./respond";
import { safeParseUri } from "./util";

type AddToQueueUriPayload = {
    uri?: string;
}

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.ADD_TO_QUEUE_URI>) {
    const uri = websocketMessage.payload.uri;
    const trackUri = typeof uri === "string" ? safeParseUri(uri) : null;

    if (typeof uri !== "string" || trackUri?.type !== "track") {
        rejectRequest<AddToQueueUriPayload>(websocketClient, websocketMessage,
            `Failed to queue URI: ${uri}. Invalid Spotify track URI.`, { uri });
        return;
    }

    return runAndRespond<AddToQueueUriPayload>(websocketClient, websocketMessage, () => Player.addToQueue([{ uri }]), { uri }, `Failed to queue URI ${uri}`);
}

export const AddToQueueUriAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.ADD_TO_QUEUE_URI,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
