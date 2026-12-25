import { afterEach, describe, expect, test } from "vitest";
import { autoOptionsConfig, parseAutoOptionsConfig } from "../src/config";

describe("AutoOptions config save behavior option", () => {
    afterEach(() => {
        parseAutoOptionsConfig({ storageName: "test" });
    });

    test("defaults autoSaveOnChange to true", () => {
        parseAutoOptionsConfig({ storageName: "test" });
        expect(autoOptionsConfig.autoSaveOnChange).toBe(true);
    });

    test("accepts autoSaveOnChange", () => {
        parseAutoOptionsConfig({ storageName: "test", autoSaveOnChange: false });
        expect(autoOptionsConfig.autoSaveOnChange).toBe(false);
    });

    test("rejects the old saveOnChange option", () => {
        expect(() => parseAutoOptionsConfig({
            storageName: "test",
            saveOnChange: false
        })).toThrow("Invalid init parameters.");
    });
});
