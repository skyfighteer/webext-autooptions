import { loadUI, InputOption } from "../options/input-option";
import type { Setting, Configuration, Option } from "../options/option-types";
import { handleInputs } from "../inputs/input-base";
import { validateInputs } from "../inputs/validate-inputs";
import { handleExtensionLifecycle } from "./lifecycle";
import { autoOptionsConfig } from "../config"
import { getItemFromStorage, setItemInStorage } from "../utils/storage";
import { debugLog } from "../utils/log";

type UpdatedSetting = Omit<Setting, "value">

let configuration: Configuration = [];

export async function loadConfig(config: Configuration) {
    configuration = config;
    await storeConfig();
    await loadUI();
}

async function storeConfig() {
    await setItemInStorage(autoOptionsConfig.storageName, configuration);
}

export async function getStoredConfig() {
    return await getItemFromStorage(autoOptionsConfig.storageName) as Configuration | null;
}

export async function updateStoredValue(settingDetails: Setting): Promise<void> {
    const { category, name, value } = settingDetails;

    const index = configuration.findIndex((s) => s.category === category && s.name === name);

    if (index !== -1) {
        configuration[index].value = value;
    } else {
        debugLog("Setting is not stored in configuration!");
        throw new Error();
    }

    await storeConfig();
}

export function getStoredValue(settingDetails: UpdatedSetting): Option.Value {
    const { category, name } = settingDetails;

    const setting = configuration.find(
        (s) => s.category === category && s.name === name
    );

    if (setting) {
        return setting.value;
    } else {
        debugLog(`Setting "${name}" from category "${category}" was not found in storage!`);
        throw new Error();
    }
}

export function getDefaultConfig() {
    let defaultConfig: Configuration = [];

    // add settings
    InputOption.options.forEach(option => {
        const category = option.category;
        const name = option.name;
        const value = option.defaultOptionValue;

        // return if it's a non-default radio
        if (value === null) return;

        // accepted
        defaultConfig.push({
            category,
            name,
            value
        })
    })

    return defaultConfig;
}

/* export to index */

export async function resetToDefault() {
    const defaultConfig = getDefaultConfig();
    await loadConfig(defaultConfig);
}

export async function saveAll() {
    if (autoOptionsConfig.autoSaveOnChange) {
        console.warn("Calling 'saveAll()' on AutoOptions is redundant when 'autoSaveOnChange' is enabled.");
        return;
    }

    for (const input of InputOption.options) {
        // note: check is not strictly necessary, but an optimization
        // to avoid exceeding the MAX_WRITE_OPERATIONS_PER_MINUTE (120) quota
        if (!input.isOnStoredOptionValue) {
            debugLog("Manually saving", input);
            await input.storeOptionValue();
        }
    }
}

export async function init() {
    InputOption.options = [];
    handleInputs();
    validateInputs(InputOption.options);
    await handleExtensionLifecycle();
}