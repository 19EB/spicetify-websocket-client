import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { rejectRequest, runAndRespond } from "./respond";
import { toNumber } from "./util";

type SkipForwardPayload = {
    amount?: number;
}

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.SKIP_FORWARD>) {
    const raw = websocketMessage.payload.amount;

    // No amount means Spotify's default of 15 seconds.
    if (raw === undefined || raw === null) {
        return runAndRespond<SkipForwardPayload>(websocketClient, websocketMessage, () => Player.skipForward(), {}, "Failed to skip forward");
    }

    const amount = toNumber(raw);
    if (amount === null || amount <= 0) {
        rejectRequest<SkipForwardPayload>(websocketClient, websocketMessage,
            `Invalid value ${JSON.stringify(raw)} for "amount". Expected a positive number of milliseconds.`, { amount: raw });
        return;
    }

    return runAndRespond<SkipForwardPayload>(websocketClient, websocketMessage, () => Player.skipForward(amount), { amount }, "Failed to skip forward");
}

export const SkipForwardAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.SKIP_FORWARD,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
