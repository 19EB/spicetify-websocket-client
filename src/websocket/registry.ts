import { WebsocketAction, WebsocketMessage } from "./incoming/types";
import { registerSongChangeListener } from "./outgoing/song-change";
import { registerQueueChangeListener } from "./outgoing/queue-change";
import { PlayAction } from "./incoming/play";
import { PlayUriAction } from "./incoming/play-uri";
import { PlayUrlAction } from "./incoming/play-url";
import { PauseAction } from "./incoming/pause";
import { TogglePlayAction } from "./incoming/toggle-play";
import { NextSongAction } from "./incoming/next-song";
import { BackAction } from "./incoming/back";
import { PreviousSongAction } from "./incoming/previous-song";
import { SkipForwardAction } from "./incoming/skip-forward";
import { SkipBackAction } from "./incoming/skip-back";
import { SeekAction } from "./incoming/seek";
import { SetShuffleAction } from "./incoming/set-shuffle";
import { ToggleShuffleAction } from "./incoming/toggle-shuffle";
import { SetRepeatAction } from "./incoming/set-repeat";
import { ToggleRepeatAction } from "./incoming/toggle-repeat";
import { SetVolumeAction } from "./incoming/set-volume";
import { DecreaseVolumeAction } from "./incoming/decrease-volume";
import { IncreaseVolumeAction } from "./incoming/increase-volume";
import { SetMuteAction } from "./incoming/set-mute";
import { ToggleMuteAction } from "./incoming/toggle-mute";
import { AddToQueueUriAction } from "./incoming/add-to-queue-uri";
import { AddToQueueUrlAction } from "./incoming/add-to-queue-url";
import { RemoveFromQueueUriAction } from "./incoming/remove-from-queue-uri";
import { RemoveFromQueueUrlAction } from "./incoming/remove-from-queue-url";
import { ClearQueueAction } from "./incoming/clear-queue";
import { SetHeartAction } from "./incoming/set-heart";
import { ToggleHeartAction } from "./incoming/toggle-heart";

import { GetPlayPauseAction } from "./incoming/get-play-pause";
import { GetDurationAction } from "./incoming/get-duration";
import { GetMuteAction } from "./incoming/get-mute";
import { GetProgressAction } from "./incoming/get-progress";
import { GetProgressPercentAction } from "./incoming/get-progress-percent";
import { GetRepeatAction } from "./incoming/get-repeat";
import { GetShuffleAction } from "./incoming/get-shuffle";
import { GetHeartAction } from "./incoming/get-heart";
import { GetVolumeAction } from "./incoming/get-volume";
import { GetPlayerStateAction } from "./incoming/get-player-state";
import { GetCurrentTrackAction } from "./incoming/get-current-track";
import { GetNextTracksAction } from "./incoming/get-next-tracks";
import { GetPreviousTracksAction } from "./incoming/get-previous-track";
import { WebsocketClient } from "./client";
import { registerPlayPauseChangeListener } from "./outgoing/play-pause-changed";
import { registerVolumeChangeListener } from "./outgoing/volume-change";

// Undo functions for the registered listeners; empty while none are registered.
let unregisterFns: (() => void)[] = [];

export const registerListeners = (websocketClient: WebsocketClient) => {
    if (unregisterFns.length > 0) {
        return;
    }

    unregisterFns = [
        registerPlayPauseChangeListener(websocketClient),
        registerSongChangeListener(websocketClient),
        registerQueueChangeListener(websocketClient),
        registerVolumeChangeListener(websocketClient),
    ];
}

// Removes every listener registerListeners added, so a replaced client leaves nothing behind.
export const unregisterListeners = () => {
    const fns = unregisterFns;
    unregisterFns = [];
    for (const unregister of fns) {
        try {
            unregister();
        } catch (error) {
            console.error("Failed to remove a player listener", error);
        }
    }
}

const eventHandlers: WebsocketAction[] = [
    PlayAction,
    PlayUriAction,
    PlayUrlAction,
    PauseAction,
    TogglePlayAction,
    NextSongAction,
    BackAction,
    PreviousSongAction,
    SkipForwardAction,
    SkipBackAction,
    SeekAction,
    SetShuffleAction,
    ToggleShuffleAction,
    SetRepeatAction,
    ToggleRepeatAction,
    SetVolumeAction,
    DecreaseVolumeAction,
    IncreaseVolumeAction,
    SetMuteAction,
    ToggleMuteAction,
    AddToQueueUriAction,
    AddToQueueUrlAction,
    RemoveFromQueueUriAction,
    RemoveFromQueueUrlAction,
    ClearQueueAction,
    SetHeartAction,
    ToggleHeartAction,

    GetPlayPauseAction,
    GetDurationAction,
    GetMuteAction,
    GetProgressAction,
    GetProgressPercentAction,
    GetRepeatAction,
    GetShuffleAction,
    GetHeartAction,
    GetVolumeAction,
    GetPlayerStateAction,
    GetCurrentTrackAction,
    GetNextTracksAction,
    GetPreviousTracksAction
]

export const isActionForMessage = <T extends WebsocketMessage>(
    action: WebsocketAction,
    message: T
): action is Extract<WebsocketAction, { requestName: T["requestName"] }> & { execute: (msg: T, websocketClient: WebsocketClient) => void } => {
    return action.requestName === message.requestName;
};


export const registerEvents = (websocketClient: WebsocketClient) => {
    const ws = websocketClient.getWebsocket();
    if (!ws) {
        console.error("Websocket is not initialized");
        return;
    }

    ws.onmessage = async function (message) {
        // Kept outside the try, so an error response can still name the request it answers.
        let requestName: string | undefined;
        let requestId: string | undefined;

        try {
            const { data } = message;
            const parsed: WebsocketMessage = JSON.parse(data);
            if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
                throw new Error("Message must be a JSON object");
            }

            requestName = typeof parsed.requestName === "string" ? parsed.requestName : undefined;
            requestId = parsed.requestId ?? undefined;

            // Requests without data may leave out the payload; handlers can rely on an object.
            if (!parsed.payload || typeof parsed.payload !== "object") {
                (parsed as { payload: object }).payload = {};
            }

            const foundAction = eventHandlers.find(action => action.requestName === parsed.requestName);
            if (foundAction && isActionForMessage(foundAction, parsed)) {
                await foundAction.execute(parsed, websocketClient);
            } else {
                console.log(`No handler found for event type: ${parsed.requestName}`);
                websocketClient.sendWebsocketMessage(
                    {
                        eventName: "Response",
                        status: "error",
                        message: `No handler found for event type: ${parsed.requestName}`,
                        requestName: parsed.requestName,
                        requestId: parsed.requestId ?? undefined
                    }
                )
            }
        } catch (error) {
            console.error("Error handling incoming message:", error);
            websocketClient.sendWebsocketMessage(
                {
                    eventName: "Response",
                    status: "error",
                    message: `Error handling message: ${error instanceof Error ? error.message : String(error)}`,
                    requestName: requestName ?? "Unknown",
                    requestId,
                }
            );
        }
    };
}