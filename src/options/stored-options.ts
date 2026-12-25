import type { Configuration, Option, Setting } from "./option-types";
import { type StorageName, getItemFromStorage } from "../utils/storage";
import { UserError } from "../utils/error";
import * as v from "valibot";
import { SerializedInputTypeMap } from "../inputs/input-types";

async function getConfiguration(storageName: StorageName): Promise<Configuration> {
    const storedConfiguration = await getItemFromStorage(storageName);
    const userHasConfiguration = storedConfiguration !== null;

    if (userHasConfiguration) {
        return storedConfiguration as Configuration;
    } else {
        throw new UserError(`No stored configuration was found with the name of "${storageName}".`);
    }
}
const SettingDetailsSchema = v.object({
    category: v.optional(v.nullable(v.string())),
    name: v.string()
})

type SettingDetails = v.InferOutput<typeof SettingDetailsSchema>;

// ****** PUBLIC  ******** //

/**
 * Access the stored options from the Chrome Storage.
 * Usage: this is a singleton, use `StoredOptions.get(StorageName)`.
 * To get a value directly from the storage, use singleton.getValue with name and category.
 */
export class StoredOptions {
    #storageName: StorageName;
    #configuration: Configuration;

    private constructor(storageName: StorageName, configuration: Configuration) {
        this.#storageName = storageName;
        this.#configuration = configuration;
    }

    public static async get(storageName: StorageName) {
        // manual typecheck for js support
        v.parse(v.string(), storageName);

        const configuration = await getConfiguration(storageName);
        return new StoredOptions(storageName, configuration);
    }

    /**
     * @param callback - Returns a `Setting` object with the changed setting's category, name, and new value.
     */
    public onValueChange(callback: (setting: Setting) => void): void {
        // this could be evoked from any change, not just AutoOptions
        return chrome.storage.onChanged.addListener((storage) => {
            const storageChange = storage[this.#storageName];

            if (!storageChange) {
                return;
            }

            const oldConfiguration = Array.isArray(storageChange.oldValue)
                ? storageChange.oldValue as Configuration
                : [];
            const newConfiguration = Array.isArray(storageChange.newValue)
                ? storageChange.newValue as Configuration
                : [];

            for (const setting of newConfiguration) {
                const oldSetting = oldConfiguration.find(item =>
                    item.category === setting.category && item.name === setting.name
                );
                if (!oldSetting || JSON.stringify(oldSetting.value) !== JSON.stringify(setting.value)) {
                    this.#updateConfiguration(setting);
                    callback(setting);
                }
            }
        })
    }

    /**
     * Get the stored value of a setting from the configuration.
     * @param settingDetails - The category and name of the setting.
     * @returns The stored value of setting.
     */
	public getValue<K extends keyof SerializedInputTypeMap>(settingDetails: SettingDetails) {
        // this throws an error on invalid type
        v.parse(SettingDetailsSchema, settingDetails);

        // category might be omitted, make sure it's null
        const { category = null, name } = settingDetails;

        const setting = this.#configuration.find(s => s.category === category && s.name === name);

		if (setting !== undefined) {
            return setting.value as SerializedInputTypeMap[K];
		} else {
			throw new UserError(`The option '${name}' is not stored in the '${this.#storageName}' configuration.`);
		}
	}

    // ** INTERNAL ** //

	#updateConfiguration(setting: Setting) {
        const index = this.#configuration.findIndex(s => s.category === setting.category && s.name === setting.name);
        if (index !== -1) {
            this.#configuration[index].value = setting.value;
        } else {
            this.#configuration.push({ ...setting });
        }
	}
}

