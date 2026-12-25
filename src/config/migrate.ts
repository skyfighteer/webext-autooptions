import { type Configuration } from "../options/option-types";
import { debugLog } from "../utils/log";

export function getMigratedConfig(storedConfiguration: Configuration, defaultConfiguration: Configuration) {
    debugLog("Extension has been updated, checking if migration is needed...");
    const migrated: Configuration = [];

    for (const storedSetting of storedConfiguration) {
        const stillExists = defaultConfiguration.some(defaultSetting =>
            defaultSetting.category === storedSetting.category &&
            defaultSetting.name === storedSetting.name
        );
        if (stillExists) {
            migrated.push({ ...storedSetting });
        }
    }

    for (const defaultSetting of defaultConfiguration) {
        const alreadyMigrated = migrated.some(setting =>
            setting.category === defaultSetting.category &&
            setting.name === defaultSetting.name
        );
        if (!alreadyMigrated) {
            migrated.push({ ...defaultSetting });
        }
    }

    return migrated;
}