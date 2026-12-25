import { AutoOptions } from "../../dist/index.mjs";
import { StoredOptions } from "../../dist/index.mjs";

(async () => {
    const ao = new AutoOptions({
        storageName: "myStoredConfig",
        autoSaveOnChange: false,
        installAction: function() {
            console.log("AutoOptions install action ran.");
        }
    })
    await ao.loadConfig();

    document.querySelector("#reset")?.addEventListener("click", () => void ao.resetToDefault());
    document.querySelector("#save")?.addEventListener("click", () => void ao.saveAll());
    document.querySelector("#refresh")?.addEventListener("click", refreshOutput);

    const storedOptions = await StoredOptions.get("myStoredConfig");
    storedOptions.onValueChange((setting) => {
        const output = document.querySelector("#change-output");
        if (output) output.textContent = JSON.stringify(setting, null, 2);
        void refreshOutput();
    });

    async function refreshOutput() {
        const fresh = await StoredOptions.get("myStoredConfig");
        const storedOutput = document.querySelector("#stored-output");
        if (!storedOutput) return;

        const raw = await chrome.storage.sync.get("myStoredConfig");
        const configuration = raw.myStoredConfig;
        const apiValues = {
            name: fresh.getValue({ category: "profile", name: "name" }),
            enabled: fresh.getValue({ category: "features", name: "enabled" }),
            theme: fresh.getValue({ category: "appearance", name: "theme" }),
            platforms: fresh.getValue({ category: "profile", name: "platforms" })
        };
        storedOutput.textContent = JSON.stringify({
            configuration,
            apiValues
        }, null, 2);
    }

    await refreshOutput();
})()