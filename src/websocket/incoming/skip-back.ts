import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { rejectRequest, runAndRespond } from "./respond";
import { toNumber } from "./util";

type SkipBackPayload = {
    amount?: number;
}

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.SKIP_BACK>) {
    const raw = websocketMessage.payload.amount;

    // No amount means Spotify's default of 15 seconds.
    if (raw === undefined || raw === null) {
        return runAndRespond<SkipBackPayload>(websocketClient, websocketMessage, () => Player.skipBack(), {}, "Failed to skip back");
    }

    const amount = toNumber(raw);
    if (amount === null || amount <= 0) {
        rejectRequest<SkipBackPayload>(websocketClient, websocketMessage,
            `Invalid value ${JSON.stringify(raw)} for "amount". Expected a positive number of milliseconds.`, { amount: raw });
        return;
    }

    return runAndRespond<SkipBackPayload>(websocketClient, websocketMessage, () => Player.skipBack(amount), { amount }, "Failed to skip back");
}

export const SkipBackAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.SKIP_BACK,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
