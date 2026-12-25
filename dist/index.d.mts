import * as v from 'valibot';

/**
 * Parameters for initializing AutoOptions.
 */
/**
 * Create an AutoOptions instance to store the options of an extension.
 */
export declare class AutoOptions {
    constructor(autoOptionsConfig: AutoOptionsConfig);
    /**
     * Load the configuration and set the inputs to their stored value.
     */
    loadConfig(): Promise<void>;
    /**
     * Reset the inputs to the default configuration.
     */
    resetToDefault(): Promise<void>;
    /**
     * Store the current state of inputs to the storage.
     */
    saveAll(): Promise<void>;
}

declare type AutoOptionsConfig = ParsedAutoOptionsConfig;

declare const AutoOptionsConfigSchema: v.StrictObjectSchema<{
    readonly storageName: v.StringSchema<undefined>;
    readonly autoSaveOnChange: v.OptionalSchema<v.BooleanSchema<undefined>, true>;
    readonly installAction: v.NullishSchema<v.FunctionSchema<undefined>, null>;
}, undefined>;

/**
 * Create the default configuration on the install of the extension.
 * @param optionsPageType - the type of option-page your extension uses with AutoOptions
 * @param hasInstallAction - set to true if you have an "installAction" set inside the options script
 */
export declare function createDefaultConfig(optionsPageType: OptionsPageType, hasInstallAction: boolean): Promise<void>;

declare namespace Option_2 {
    type Category = string | null;
    type Name = string;
    type Value = SerializedInputValue;
}

declare type OptionsPageType = typeof optionsPageTypes[number];

declare const optionsPageTypes: readonly ["fullPage", "embedded", "popup"];

declare type ParsedAutoOptionsConfig = v.InferOutput<typeof AutoOptionsConfigSchema>;

declare type SerializedInputTypeMap = {
    [K in SupportedInputType]: K extends "checkbox" ? boolean : K extends "range" ? number : K extends "select-one" ? string : K extends "select-multiple" ? string[] : string;
};

declare type SerializedInputValue = SerializedInputTypeMap[keyof SerializedInputTypeMap];

declare interface Setting {
    category: Option_2.Category;
    name: Option_2.Name;
    value: Option_2.Value;
}

declare type SettingDetails = v.InferOutput<typeof SettingDetailsSchema>;

declare const SettingDetailsSchema: v.ObjectSchema<{
    readonly category: v.OptionalSchema<v.NullableSchema<v.StringSchema<undefined>, undefined>, undefined>;
    readonly name: v.StringSchema<undefined>;
}, undefined>;

declare type StorageName = string;

/**
 * Access the stored options from the Chrome Storage.
 * Usage: this is a singleton, use `StoredOptions.get(StorageName)`.
 * To get a value directly from the storage, use singleton.getValue with name and category.
 */
export declare class StoredOptions {
    #private;
    private constructor();
    static get(storageName: StorageName): Promise<StoredOptions>;
    /**
     * @param callback - Returns a `Setting` object with the changed setting's category, name, and new value.
     */
    onValueChange(callback: (setting: Setting) => void): void;
    /**
     * Get the stored value of a setting from the configuration.
     * @param settingDetails - The category and name of the setting.
     * @returns The stored value of setting.
     */
    getValue<K extends keyof SerializedInputTypeMap>(settingDetails: SettingDetails): SerializedInputTypeMap[K];
}

declare const SUPPORTED_INPUT_TYPES: readonly ["checkbox", "color", "date", "datetime-local", "email", "month", "number", "radio", "range", "tel", "text", "time", "url", "week", "select-one", "select-multiple", "textarea"];

declare type SupportedInputType = typeof SUPPORTED_INPUT_TYPES[number];

export { }
