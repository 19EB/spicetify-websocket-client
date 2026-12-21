import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { rejectRequest, runAndRespond } from "./respond";
import { toNumber } from "./util";

type SeekPayload = {
    position?: number;
}

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.SEEK>) {
    const position = toNumber(websocketMessage.payload.position);

    if (position === null || position < 0) {
        rejectRequest<SeekPayload>(websocketClient, websocketMessage,
            `Invalid value ${JSON.stringify(websocketMessage.payload.position)} for "position". Expected a fraction between 0 and 1, or a position in milliseconds.`,
            { position: websocketMessage.payload.position });
        return;
    }

    return runAndRespond<SeekPayload>(websocketClient, websocketMessage, () => Player.seek(position), { position }, "Failed to seek");
}

export const SeekAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.SEEK,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
