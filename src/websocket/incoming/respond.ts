import { WebsocketClient } from "../client";
import { WebsocketResponse } from "../outgoing/types";

// How long to wait for Spotify to confirm an action before reporting it as failed.
const ACTION_TIMEOUT_MS = 10_000;

// The parts of an incoming message a response needs.
export type RequestInfo = {
    requestName: string;
    requestId?: string;
    callback?: boolean;
};

type ResponseBody<T> = {
    status: "ok" | "error";
    message?: string;
    payload?: T;
};

export const errorMessage = (error: unknown) =>
    error instanceof Error ? error.message : String(error);

// Sends a response that echoes requestName and requestId, unless the request opted out
// with callback: false.
export function sendResponse<T>(websocketClient: WebsocketClient, request: RequestInfo, body: ResponseBody<T>) {
    if (request.callback != undefined && request.callback !== true) return;

    const response: WebsocketResponse<T> = {
        eventName: "Response",
        status: body.status,
        requestName: request.requestName,
        requestId: request.requestId,
        message: body.message,
        payload: body.payload,
    };

    websocketClient.sendWebsocketMessage(response);
}

// Rejects a request without touching Spotify, for input that failed validation.
export function rejectRequest<T>(websocketClient: WebsocketClient, request: RequestInfo, message: string, payload?: T) {
    sendResponse(websocketClient, request, { status: "error", message, payload });
}

const withTimeout = <T>(promise: Promise<T>, timeoutMs: number) =>
    new Promise<T>((resolve, reject) => {
        const timer = window.setTimeout(
            () => reject(new Error(`Spotify did not respond within ${timeoutMs / 1000} seconds`)),
            timeoutMs,
        );
        promise.then(
            (value) => { window.clearTimeout(timer); resolve(value); },
            (error) => { window.clearTimeout(timer); reject(error); },
        );
    });

// Runs a Spotify action and responds once it has finished: "ok" when it resolved,
// "error" with the reason when it threw, rejected or timed out.
export async function runAndRespond<T>(
    websocketClient: WebsocketClient,
    request: RequestInfo,
    action: () => Promise<unknown> | unknown,
    payload?: T,
    failureMessage = "Request failed",
) {
    try {
        await withTimeout(Promise.resolve().then(action), ACTION_TIMEOUT_MS);
        sendResponse(websocketClient, request, { status: "ok", payload });
    } catch (error) {
        console.error(`${request.requestName} failed`, error);
        sendResponse(websocketClient, request, {
            status: "error",
            message: `${failureMessage}: ${errorMessage(error)}`,
            payload,
        });
    }
}
