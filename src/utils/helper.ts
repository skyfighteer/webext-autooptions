import { isDebug } from "../config";

export { deDuplicateArray, hasText, hasWhiteSpace } from "../../../sky-helper/dist/index.mjs";

const name = chrome.runtime.getManifest().short_name;

export function debugLog(message: string, ...logs: any[]) {
    if (isDebug) {
        console.log(`${name} Debug: ${message}`);
        if (logs) {
            logs.forEach((log) => console.log(log));
            console.log("\n")
        }
    }
}