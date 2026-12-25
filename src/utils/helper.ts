export const manifest = chrome.runtime.getManifest();

export function hasText(value: string): boolean {
    return value.trim().length > 0;
}

export function hasWhiteSpace(value: string): boolean {
    return /\s/.test(value);
}