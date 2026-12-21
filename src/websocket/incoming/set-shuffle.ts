import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { rejectRequest, runAndRespond } from "./respond";

type SetShufflePayload = {
    state?: boolean;
}

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.SET_SHUFFLE>) {
    const state = websocketMessage.payload.state;

    // Validate before touching Spotify, so a bad value never changes anything.
    if (typeof state !== "boolean") {
        rejectRequest<SetShufflePayload>(websocketClient, websocketMessage,
            `Invalid value ${JSON.stringify(state)} for "state". Expected true or false.`, { state });
        return;
    }

    return runAndRespond<SetShufflePayload>(websocketClient, websocketMessage, () => Player.setShuffle(state), { state }, "Failed to set shuffle");
}

export const SetShuffleAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.SET_SHUFFLE,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
