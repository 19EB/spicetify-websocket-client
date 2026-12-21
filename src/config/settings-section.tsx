// Renders the extension's options into Spotify's settings page (/preferences).
//
// This replaces the spcr-settings package, which stopped working with Spotify 1.3.x:
// Spotify now hides every `.x-settings-section` that has no child carrying the
// `data-settings-row` attribute, and spcr-settings never sets it, so its section was
// rendered but stayed invisible. The classes spcr-settings used for its title and
// inputs are also gone from Spotify's CSS.
//
// Values are stored exactly the way spcr-settings stored them
// (LocalStorage key `${settingsId}.${field}`, JSON `{ value }`), so settings saved by
// earlier versions are kept.

import type { SettingsProvider } from "./provider";

const { React, ReactDOM } = Spicetify;

const SETTINGS_PATH = "/preferences";
const NATIVE_PAGE_SELECTOR = '[data-testid="settings-page"]';
// Used by Spotify versions before the settings page carried a test id.
const LEGACY_CONTAINER_SELECTOR = ".main-view-container__scroll-node-child main div";

type InputField = {
    type: "input";
    description: string;
    defaultValue: string;
    inputType?: string;
    onChange?: (value: string) => void;
};

type ToggleField = {
    type: "toggle";
    description: string;
    defaultValue: boolean;
    onChange?: (value: boolean) => void;
};

type SettingsField = InputField | ToggleField;

const inputStyle: React.CSSProperties = {
    boxSizing: "border-box",
    width: "100%",
    maxWidth: 220,
    height: 32,
    padding: "0 12px",
    border: "1px solid var(--essential-subdued, #7c7c7c)",
    borderRadius: 4,
    background: "var(--background-tinted-base, #2a2a2a)",
    color: "var(--text-base, #fff)",
    fontSize: "0.875rem",
};

export class SettingsSection implements SettingsProvider {
    private readonly fields: Record<string, SettingsField> = {};
    private observer: MutationObserver | null = null;
    private scheduled = false;
    private unmount: (() => void) | null = null;

    constructor(public readonly name: string, public readonly settingsId: string) {}

    addInput(
        nameId: string,
        description: string,
        defaultValue: string,
        onChange?: (value: string) => void,
        inputType?: string,
    ) {
        this.fields[nameId] = { type: "input", description, defaultValue, inputType, onChange };
    }

    addToggle(nameId: string, description: string, defaultValue: boolean, onChange?: (value: boolean) => void) {
        this.fields[nameId] = { type: "toggle", description, defaultValue, onChange };
    }

    getFieldValue<T>(nameId: string): T | undefined {
        const raw = Spicetify.LocalStorage.get(`${this.settingsId}.${nameId}`);
        if (!raw) return undefined;
        try {
            return JSON.parse(raw)?.value as T | undefined;
        } catch {
            return undefined;
        }
    }

    setFieldValue(nameId: string, value: unknown) {
        Spicetify.LocalStorage.set(`${this.settingsId}.${nameId}`, JSON.stringify({ value }));
    }

    // Stores defaults for fields that have no value yet and starts watching for the
    // settings page. The page is mounted and unmounted by Spotify's router, so the
    // section is re-inserted whenever the page appears without it.
    async pushSettings() {
        for (const [nameId, field] of Object.entries(this.fields)) {
            if (this.getFieldValue(nameId) === undefined) {
                this.setFieldValue(nameId, field.defaultValue);
            }
        }

        this.observer?.disconnect();
        this.observer = new MutationObserver(() => this.scheduleInject());
        this.observer.observe(document.body, { childList: true, subtree: true });
        this.scheduleInject();
    }

    private scheduleInject() {
        if (this.scheduled) return;
        this.scheduled = true;
        requestAnimationFrame(() => {
            this.scheduled = false;
            this.inject();
        });
    }

    private isOnSettingsPage(): boolean {
        const pathname = Spicetify.Platform?.History?.location?.pathname;
        // If History is unavailable, fall back to looking for the page itself.
        return pathname === undefined || pathname === SETTINGS_PATH;
    }

    private findNativeSections(page: Element): Element[] {
        return Array.from(page.querySelectorAll(".x-settings-section")).filter(
            (section) => !section.closest(`[id="${this.settingsId}"]`),
        );
    }

    private findSettingsPage(): HTMLElement | null {
        return (
            document.querySelector<HTMLElement>(NATIVE_PAGE_SELECTOR) ??
            document.querySelector<HTMLElement>(LEGACY_CONTAINER_SELECTOR)
        );
    }

    private inject() {
        if (!this.isOnSettingsPage()) return;

        const page = this.findSettingsPage();
        if (!page) return;
        // Wait until Spotify has rendered its own sections, so ours lands after them.
        const nativeSections = this.findNativeSections(page);
        if (nativeSections.length === 0) return;

        const existing = document.getElementById(this.settingsId);
        if (existing && page.contains(existing)) return;
        // Spotify unmounted the settings page, taking our container with it.
        this.unmount?.();
        this.unmount = null;
        existing?.remove();

        const container = document.createElement("div");
        container.id = this.settingsId;
        const lastNative = nativeSections[nativeSections.length - 1];
        lastNative.insertAdjacentElement("afterend", container);

        const element = <this.FieldsContainer />;
        if (typeof ReactDOM.createRoot === "function") {
            const root = ReactDOM.createRoot(container);
            root.render(element);
            this.unmount = () => root.unmount();
        } else {
            ReactDOM.render(element, container);
            this.unmount = () => ReactDOM.unmountComponentAtNode(container);
        }
    }

    private FieldsContainer = () => (
        <div className="x-settings-section" style={{ marginTop: 24 }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 700, margin: "0 0 8px", color: "var(--text-base, #fff)" }}>
                {this.name}
            </h2>
            {Object.entries(this.fields).map(([nameId, field]) => (
                <this.Field key={nameId} nameId={nameId} field={field} />
            ))}
        </div>
    );

    private Field = ({ nameId, field }: { nameId: string; field: SettingsField }) => {
        const id = `${this.settingsId}.${nameId}`;
        const [value, setValue] = React.useState(() => this.getFieldValue(nameId) ?? field.defaultValue);

        const update = (next: string | boolean) => {
            setValue(next);
            this.setFieldValue(nameId, next);
        };

        return (
            // Spotify hides any settings section without a `data-settings-row` child.
            <div className="x-settings-row" data-settings-row="true">
                <div className="x-settings-firstColumn">
                    <label htmlFor={id} style={{ color: "var(--text-subdued, #b3b3b3)", fontSize: "0.875rem" }}>
                        {field.description}
                    </label>
                </div>
                <div className="x-settings-secondColumn">
                    {field.type === "input" ? (
                        <input
                            id={id}
                            dir="ltr"
                            style={inputStyle}
                            type={field.inputType || "text"}
                            value={value as string}
                            onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                                update(event.currentTarget.value);
                                field.onChange?.(event.currentTarget.value);
                            }}
                        />
                    ) : (
                        <label className="x-toggle-wrapper">
                            <input
                                id={id}
                                className="x-toggle-input"
                                type="checkbox"
                                checked={Boolean(value)}
                                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                                    update(event.currentTarget.checked);
                                    field.onChange?.(event.currentTarget.checked);
                                }}
                            />
                            <span className="x-toggle-indicatorWrapper">
                                <span className="x-toggle-indicator"></span>
                            </span>
                        </label>
                    )}
                </div>
            </div>
        );
    };
}
