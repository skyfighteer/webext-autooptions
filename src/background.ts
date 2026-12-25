import { UserError } from "./utils/error";
import { manifest } from "./utils/helper";
import { debugLog } from "./utils/log";
import { updateExtensionVersion } from "./config/lifecycle";
import * as v from "valibot";

const optionsPageTypes = ["fullPage", "embedded", "popup"] as const;
type OptionsPageType = typeof optionsPageTypes[number];

function isServiceWorker() {
    return "serviceWorker" in self;
}

function isStorageAccessAllowed() {
    return chrome.storage !== undefined;
}

function isExtensionUnpacked() {
    return !("update_url" in manifest);
}

function createTab(url: string, active: boolean) {
    chrome.tabs.create({
        url,
        active
    });
}

function getOptionsPageUrl(optionType: OptionsPageType) {
    const optionsPageTypesUrl: Record<OptionsPageType, string | undefined> = {
        fullPage: manifest.options_page, // always full tab
        embedded: manifest.options_ui?.page, // might be embedded / full tab
        popup: manifest.action?.default_popup // popup on the extension bar
    }

    const optionPageTypeUrl = optionsPageTypesUrl[optionType];

    if (!optionPageTypeUrl) {
        throw new UserError("The given options page does not exist. Check your manifest.json file.")
    }

    return optionPageTypeUrl;
}

/**
 * Create the default configuration on the install of the extension.
 * @param optionsPageType - the type of option-page your extension uses with AutoOptions
 * @param hasInstallAction - set to true if you have an "installAction" set inside the options script
 */
export async function createDefaultConfig(optionsPageType: OptionsPageType, hasInstallAction: boolean) {
    if (!isServiceWorker()) {
        throw new UserError("The 'createDefaultConfig' function must be initiated from the background script.");
    }

    if (!isStorageAccessAllowed()) {
        throw new UserError("Unable to access chrome storage. Try declaring the 'storage' permission in the extension's manifest.");
    }

    // parsing to avoid errors
    v.parse(v.picklist(optionsPageTypes), optionsPageType);
    v.parse(v.boolean(), hasInstallAction);
    
    chrome.runtime.onInstalled.addListener(async ({ reason }) => {
        // default config
        if (reason === "install") {
            await updateExtensionVersion();

            // open bg page
            const url = getOptionsPageUrl(optionsPageType);
            const isEmbedded = optionsPageType === "embedded" && manifest.options_ui?.open_in_tab === false;

            if (isEmbedded && hasInstallAction) {
                chrome.runtime.openOptionsPage();
            } else {
                createTab(url, hasInstallAction);
            }
            // ... the rest is handled in the JS file of the options tab
        }

        // --- migration ---
        if (reason === "update") {
            // note: this function would be triggered when extension is manually updated by dev while testing locally
            if (isExtensionUnpacked()) {
                debugLog("Skipping migrating configuration on pressing 'update'...");
                return;
            }

            const url = getOptionsPageUrl(optionsPageType);
            createTab(url, false);
        }
    })
}