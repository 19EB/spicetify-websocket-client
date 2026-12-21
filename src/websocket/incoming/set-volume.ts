import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { rejectRequest, runAndRespond } from "./respond";
import { toNumber } from "./util";

type SetVolumePayload = {
    level?: number;
}

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.SET_VOLUME>) {
    const level = toNumber(websocketMessage.payload.level);

    if (level === null) {
        rejectRequest<SetVolumePayload>(websocketClient, websocketMessage,
            `Invalid value ${JSON.stringify(websocketMessage.payload.level)} for "level". Expected a number between 0 and 1.`,
            { level: websocketMessage.payload.level });
        return;
    }

    const clamped = Math.max(0, Math.min(level, 1));
    return runAndRespond<SetVolumePayload>(websocketClient, websocketMessage, () => Player.setVolume(clamped), { level: clamped }, "Failed to set volume");
}

export const SetVolumeAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.SET_VOLUME,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
