export type StorageName = string;

export async function setItemInStorage<T>(storageName: StorageName, item: T) {
    await chrome.storage.sync.set({ [storageName]: item });
}

export async function removeItemFromStorage(storageName: StorageName) {
    await chrome.storage.sync.remove(storageName);
}

export async function getItemFromStorage(storageName: StorageName): Promise<unknown | null> {
    const extensionStorageContent = await chrome.storage.sync.get(storageName);

    // get the stored config (anything serializable: a string / an object / nothing = undefined)
    const storedConfig: Record<string, any> | string | undefined = extensionStorageContent[storageName];

    // check if we have a stored config
    if (storedConfig !== undefined) {
        return storedConfig;
    } else {
        return null;
    }
}