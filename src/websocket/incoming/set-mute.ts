import { WEBSOCKET_EVENT_TYPES, WebsocketAction, WebsocketMessageGuard } from "./types";
import { WebsocketClient } from "../client";
import { Player } from "../../platform";
import { rejectRequest, runAndRespond } from "./respond";

type SetMutePayload = {
    state?: boolean;
}

function handleRequest(websocketClient: WebsocketClient, websocketMessage: WebsocketMessageGuard<WEBSOCKET_EVENT_TYPES.SET_MUTE>) {
    const state = websocketMessage.payload.state;

    // Validate before touching Spotify, so a bad value never changes anything.
    if (typeof state !== "boolean") {
        rejectRequest<SetMutePayload>(websocketClient, websocketMessage,
            `Invalid value ${JSON.stringify(state)} for "state". Expected true or false.`, { state });
        return;
    }

    return runAndRespond<SetMutePayload>(websocketClient, websocketMessage, () => Player.setMute(state), { state }, "Failed to set mute");
}

export const SetMuteAction: WebsocketAction = {
    requestName: WEBSOCKET_EVENT_TYPES.SET_MUTE,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
}
