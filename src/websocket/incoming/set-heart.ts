import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { rejectRequest, runAndRespond } from "./respond";

type SetHeartPayload = {
    status?: boolean;
}

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.SET_HEART>) {
    const status = websocketMessage.payload.status;

    // Validate before touching Spotify, so a bad value never changes anything.
    if (typeof status !== "boolean") {
        rejectRequest<SetHeartPayload>(websocketClient, websocketMessage,
            `Invalid value ${JSON.stringify(status)} for "status". Expected true or false.`, { status });
        return;
    }

    return runAndRespond<SetHeartPayload>(websocketClient, websocketMessage, () => Player.setHeart(status), { status }, "Failed to set heart");
}

export const SetHeartAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.SET_HEART,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
