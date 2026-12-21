import { WebsocketIcon, getStatusText } from "../icons/WebsocketIcon";
import { useWebsocketStatus } from "../hooks/useWebsocketStatus";
import { WebsocketDialogContent } from "./WebsocketDialog";
import { asyncElement } from "../../dom/await-element";
import { Platform } from "../../platform";
import { nameId } from "../../settings.json";

const { React } = Spicetify;

const scrollToSettings = async () => {
    const websocketSettings = await asyncElement<HTMLElement>(`[id="${nameId}"]`);
    if (websocketSettings) {
        websocketSettings.scrollIntoView({ behavior: "smooth", block: "center" });
    }
}

// Prefer Spicetify's History, and fall back to the one resolved from Spotify's
// service registry, so the button works even if one of them is unavailable.
const openSettingsPage = () => {
    const history = Spicetify.Platform?.History ?? Platform.History;
    history.push("/preferences");
    setTimeout(scrollToSettings, 500);
}

const openDialog = () => {
    Spicetify.PopupModal.display({
        title: "Websocket client",
        content: (
            <WebsocketDialogContent
                onOpenSettings={() => {
                    Spicetify.PopupModal.hide();
                    openSettingsPage();
                }}
            />
        ),
    });
}

// Plain fallbacks in case Spicetify cannot resolve these components for the
// installed Spotify version.
const FallbackButton = ({ children, onClick }: { children: React.ReactNode; onClick: () => void; buttonSize?: string }) => (
    <button
        type="button"
        onClick={onClick}
        style={{ background: "transparent", border: "none", padding: 8, cursor: "pointer", display: "flex" }}
    >
        {children}
    </button>
);
const FallbackTooltip = ({ children }: { children: React.ReactNode; label: string }) => <>{children}</>;

export const WebsocketButton = () => {
    const status = useWebsocketStatus();
    const statusText = getStatusText(status);

    const Button = Spicetify.ReactComponent?.ButtonTertiary ?? FallbackButton;
    const TooltipWrapper = Spicetify.ReactComponent?.TooltipWrapper ?? FallbackTooltip;

    return (
        <TooltipWrapper label={statusText}>
            <Button buttonSize="sm" aria-label={statusText} onClick={openDialog}>
                <div style={{ display: "flex", alignItems: "center" }}>
                    <WebsocketIcon status={status} />
                </div>
            </Button>
        </TooltipWrapper>
    )
}
