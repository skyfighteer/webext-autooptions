import { parseAutoOptionsConfig } from "./config";
import { init, resetToDefault, saveAll } from "./config/config-handler";
import type { AutoOptionsConfig } from "./config";

/**
 * Parameters for initializing AutoOptions.
 */
/**
 * Create an AutoOptions instance to store the options of an extension.
 */
class AutoOptions {
    constructor(autoOptionsConfig: AutoOptionsConfig) {
        parseAutoOptionsConfig(autoOptionsConfig);
    }

    /**
     * Load the configuration and set the inputs to their stored value.
     */
    public async loadConfig() {
        await init();
    }
    
    /**
     * Reset the inputs to the default configuration.
     */
    public async resetToDefault() {
        await resetToDefault();
    }

    /**
     * Store the current state of inputs to the storage.
     */
    public async saveAll() {
        await saveAll();
    }
}

export { type AutoOptionsConfig, AutoOptions }