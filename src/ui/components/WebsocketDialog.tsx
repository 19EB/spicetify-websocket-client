import { WebsocketIcon, getStatusText } from "../icons/WebsocketIcon";
import { WebsocketConnectionStatus } from "../../websocket/types";
import { useWebsocketStatus } from "../hooks/useWebsocketStatus";

const { React } = Spicetify;

// The dialog is shown with Spicetify.PopupModal rather than
// Spicetify.ReactComponent.ConfirmDialog. Since Spotify 1.3.x the confirm dialog no
// longer carries the `confirmDialog` class names Spicetify looks for, so Spicetify
// resolves ConfirmDialog to the wrong module and opening it fails. PopupModal is
// Spicetify's own element and does not depend on Spotify's internals.

const buttonBase: React.CSSProperties = {
    minWidth: 120,
    padding: "8px 24px",
    borderRadius: 9999,
    border: "none",
    fontSize: "0.875rem",
    fontWeight: 700,
    cursor: "pointer",
};

type DialogProps = {
    onOpenSettings: () => void;
};

export const WebsocketDialogContent = ({ onOpenSettings }: DialogProps) => {
    const status = useWebsocketStatus();
    // The client is absent if the platform APIs could not be resolved on startup.
    const websocketClient = globalThis.websocketClient;
    const isConnected = status === WebsocketConnectionStatus.CONNECTED;
    const isBusy = status === WebsocketConnectionStatus.CONNECTING;

    const toggleConnection = () => {
        if (isConnected) websocketClient?.disconnect();
        else websocketClient?.connect();
    };

    return (
        <div style={{ marginTop: 24, marginBottom: 8, display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
            <WebsocketIcon size={32} status={status} />
            <span>{getStatusText(status)}</span>
            {!websocketClient && (
                <span style={{ color: "var(--text-subdued, #b3b3b3)", fontSize: "0.875rem", textAlign: "center" }}>
                    The websocket client could not start. See the console for details.
                </span>
            )}
            <button
                type="button"
                disabled={!websocketClient || isBusy}
                onClick={toggleConnection}
                style={{
                    ...buttonBase,
                    background: isConnected ? "#f43f5e" : "#2e77d0",
                    color: "#fff",
                    opacity: !websocketClient || isBusy ? 0.5 : 1,
                }}
            >
                {isConnected ? "Disconnect" : "Connect"}
            </button>
            <button
                type="button"
                onClick={onOpenSettings}
                style={{
                    ...buttonBase,
                    background: "transparent",
                    color: "var(--text-base, #fff)",
                    border: "1px solid var(--essential-subdued, #7c7c7c)",
                }}
            >
                Settings
            </button>
        </div>
    );
};
