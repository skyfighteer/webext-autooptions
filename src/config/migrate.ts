import { type Configuration, type Option } from "../options/option-types";
import { debugLog } from "../utils/log";

export interface RadioOptionGroup {
    category: Option.Category;
    name: Option.Name;
    values: string[];
}

export function getMigratedConfig(
    storedConfiguration: Configuration,
    defaultConfiguration: Configuration,
    radioOptionGroups: readonly RadioOptionGroup[] = []
) {
    debugLog("Extension has been updated, checking if migration is needed...");
    const migrated: Configuration = [];

    for (const storedSetting of storedConfiguration) {
        const stillExists = defaultConfiguration.some(defaultSetting =>
            defaultSetting.category === storedSetting.category &&
            defaultSetting.name === storedSetting.name
        );
        if (stillExists) {
            const radioGroup = radioOptionGroups.find(group =>
                group.category === storedSetting.category &&
                group.name === storedSetting.name
            );
            if (radioGroup &&
                (typeof storedSetting.value !== "string" || !radioGroup.values.includes(storedSetting.value))) {
                const defaultSetting = defaultConfiguration.find(defaultSetting =>
                    defaultSetting.category === storedSetting.category &&
                    defaultSetting.name === storedSetting.name
                );
                if (defaultSetting) {
                    migrated.push({ ...defaultSetting });
                }
                continue;
            }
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