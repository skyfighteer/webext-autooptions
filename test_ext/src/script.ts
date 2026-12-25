import { StoredOptions } from "../../dist/index.mjs";


/*
(async () => {
    const storedOptions = await StoredOptions.get("myStoredConfig")
    storedOptions.onValueChange((cb) => {
        console.log(cb)
    })
})()
    */
import { StoredOptions } from "../../dist/index.mjs";

(async () => {
    const storedOptions = await StoredOptions.get("myStoredConfig");
    storedOptions.onValueChange(setting => {
        console.log("AutoOptions content-script change:", setting);
    });
})();