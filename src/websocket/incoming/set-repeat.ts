import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { rejectRequest, runAndRespond } from "./respond";
import { toNumber } from "./util";

type SetRepeatPayload = {
    mode?: number;
}

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.SET_REPEAT>) {
    const mode = toNumber(websocketMessage.payload.mode);

    if (mode !== 0 && mode !== 1 && mode !== 2) {
        rejectRequest<SetRepeatPayload>(websocketClient, websocketMessage,
            `Invalid value ${JSON.stringify(websocketMessage.payload.mode)} for "mode". Expected 0 (off), 1 (context) or 2 (track).`,
            { mode: websocketMessage.payload.mode });
        return;
    }

    return runAndRespond<SetRepeatPayload>(websocketClient, websocketMessage, () => Player.setRepeat(mode), { mode }, "Failed to set repeat");
}

export const SetRepeatAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.SET_REPEAT,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
