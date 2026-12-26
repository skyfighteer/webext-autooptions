// @vitest-environment jsdom

import { afterAll, afterEach, beforeAll, describe, expect, test, vi } from "vitest";

let handleInputs: typeof import("../src/inputs/input-base").handleInputs;
let InputOption: typeof import("../src/options/input-option").InputOption;
let loadConfig: typeof import("../src/config/config-handler").loadConfig;
let validateInputs: typeof import("../src/inputs/validate-inputs").validateInputs;

beforeAll(async () => {
    vi.stubGlobal("chrome", {
        runtime: {
            getManifest: () => ({ version: "1.0.0" })
        },
        storage: {
            sync: {
                set: async () => undefined
            }
        }
    });

    const { parseAutoOptionsConfig } = await import("../src/config");
    parseAutoOptionsConfig({ storageName: "test" });
    ({ handleInputs } = await import("../src/inputs/input-base"));
    ({ InputOption } = await import("../src/options/input-option"));
    ({ loadConfig } = await import("../src/config/config-handler"));
    ({ validateInputs } = await import("../src/inputs/validate-inputs"));
});

afterAll(() => {
    vi.unstubAllGlobals();
});

describe("input names", () => {
    afterEach(() => {
        document.body.innerHTML = "";
        InputOption.options = [];
    });

    test("requires non-radio inputs to have a name", () => {
        document.body.innerHTML = `<input type="text">`;

        expect(() => handleInputs()).toThrow("All inputs must have a 'name' set!");
    });

    test("allows named non-radio inputs", () => {
        document.body.innerHTML = `
            <input type="text" name="title">
            <textarea name="description"></textarea>
        `;

        expect(() => handleInputs()).not.toThrow();
    });

    test("requires radio inputs to have a name", () => {
        document.body.innerHTML = `<input type="radio" data-ao-value="choice">`;

        expect(() => handleInputs()).toThrow("All inputs must have a 'name' set!");
    });

    test("does not use an input id as a radio value", () => {
        document.body.innerHTML = `<input type="radio" name="choice" id="legacy-id" data-ao-value="selected">`;
        handleInputs();

        expect(InputOption.options[0].input.getRadioValue()).toBe("selected");
    });

    test("requires radios to have a non-empty ao-value", () => {
        document.body.innerHTML = `<input type="radio" name="choice">`;

        expect(() => handleInputs()).toThrow("Radio inputs must have a non-empty 'ao-value' property!");
    });

    test("rejects non-radio inputs sharing a radio setting key", () => {
        document.body.innerHTML = `
            <input type="radio" name="choice" data-ao-category="settings" data-ao-value="a">
            <input type="text" name="choice" data-ao-category="settings">
        `;

        expect(() => handleInputs()).toThrow("There is already an input with the same 'name' 'choice' in the same category.");
    });

    test("recognizes radio groups with inherited object property names", () => {
        document.body.innerHTML = `
            <input type="radio" name="constructor" data-ao-value="a" data-ao-default>
            <input type="radio" name="toString" data-ao-value="b" data-ao-default>
        `;
        handleInputs();

        expect(() => validateInputs(InputOption.options)).not.toThrow();
    });

    test("rejects duplicate radio option values within a group", () => {
        document.body.innerHTML = `
            <input type="radio" name="choice" data-ao-value="same" data-ao-default>
            <input type="radio" name="choice" data-ao-value="same">
        `;
        handleInputs();

        expect(() => validateInputs(InputOption.options)).toThrow("Every radio input inside the same group must have a unique 'ao-value'!");
    });

    test("treats unchanged multi-select values as stored", async () => {
        document.body.innerHTML = `
            <select name="platforms" multiple>
                <option value="chrome">Chrome</option>
                <option value="firefox">Firefox</option>
            </select>
        `;
        handleInputs();
        await loadConfig([{
            category: null,
            name: "platforms",
            value: ["firefox", "chrome"]
        }]);

        expect(InputOption.options[0].isOnStoredOptionValue).toBe(true);
    });
});
