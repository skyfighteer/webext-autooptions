const isDebug = typeof process !== "undefined" && process.env?.NODE_ENV === "development";

export function debugLog(message: string, ...logs: any[]) {
    if (isDebug) {
        console.log(`webext-autooptions: ${message}`, ...logs);
    }
}