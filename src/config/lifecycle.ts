import { compareVersions } from "compare-versions";
import { debugLog } from "../utils/log";
import { getMigratedConfig } from "./migrate";
import { getStoredConfig, loadConfig, resetToDefault, getDefaultConfig } from "./config-handler";
import { InputOption } from "../options/input-option";
import type { RadioOptionGroup } from "./migrate";
import { Configuration } from "../options/option-types";
import { autoOptionsConfig } from "../config"
import { manifest } from "../utils/helper";
import { getItemFromStorage, setItemInStorage } from "../utils/storage";

function getExtensionVersion() {
    return manifest.version;
}

async function getStoredExtensionVersion() {
    const version = await getItemFromStorage("extensionVersion");
    return version as string | null;
}

export async function updateExtensionVersion() {
    debugLog("Extension version stored");
    await setItemInStorage("extensionVersion", getExtensionVersion());
}

function closeCurrentTab() {
    chrome.tabs.getCurrent(tab => {
        const tabId = tab?.id as number;
        chrome.tabs.remove(tabId);
    })
}

export async function handleExtensionLifecycle() {
    // just installed extension
    const isFirstStartup = await getStoredConfig() === null;

    if (isFirstStartup) {
        await resetToDefault();

        if (autoOptionsConfig.installAction === null) {
            closeCurrentTab();
        } else {
            debugLog("There is an install action, keeping the tab open.");
            await autoOptionsConfig.installAction();
        }

        return;
    }

    // just updated extension
    if (await isExtensionUpdated()) {
       await updateExtensionVersion();
       const currentConfiguration = await getStoredConfig() as Configuration;
       const newConfiguration = getDefaultConfig();
       const radioOptionGroups = InputOption.options.reduce<RadioOptionGroup[]>((groups, option) => {
           if (!option.input.isRadio) return groups;

           let group = groups.find(item =>
               item.category === option.category &&
               item.name === option.name
           );
           if (!group) {
               group = {
                   category: option.category,
                   name: option.name,
                   values: []
               };
               groups.push(group);
           }
           group.values.push(option.input.getRadioValue());
           return groups;
       }, []);
       const updatedConfiguration = getMigratedConfig(currentConfiguration, newConfiguration, radioOptionGroups);
       await loadConfig(updatedConfiguration);
       closeCurrentTab();

       return;
    }

    // simply opened options
    const storedConfig = await getStoredConfig() as Configuration;
    await loadConfig(storedConfig);
}

export async function isExtensionUpdated() {
    const currentVersion = getExtensionVersion();
    const storedVersion = await getStoredExtensionVersion();
    if (storedVersion === null) {
        return false;
    }
    const isExtensionUpdated = compareVersions(currentVersion, storedVersion) === 1;

    if (isExtensionUpdated) {
        debugLog(`Extension version updated: ${storedVersion} → ${currentVersion}`);
    }

    return isExtensionUpdated;
}