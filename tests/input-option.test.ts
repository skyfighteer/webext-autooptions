// @vitest-environment jsdom

import { afterAll, afterEach, beforeAll, describe, expect, test, vi } from "vitest";

let handleInputs: typeof import("../src/inputs/input-base").handleInputs;
let InputOption: typeof import("../src/options/input-option").InputOption;

beforeAll(async () => {
    vi.stubGlobal("chrome", {
        runtime: {
            getManifest: () => ({ version: "1.0.0" })
        }
    });

    const { parseAutoOptionsConfig } = await import("../src/config");
    parseAutoOptionsConfig({ storageName: "test" });
    ({ handleInputs } = await import("../src/inputs/input-base"));
    ({ InputOption } = await import("../src/options/input-option"));
});

afterAll(() => {
    vi.unstubAllGlobals();
});

describe("input names", () => {
    afterEach(() => {
        document.body.innerHTML = "";
        InputOption.options = [];
    });

    test("allows unnamed non-radio inputs", () => {
        document.body.innerHTML = `
            <input type="text">
            <input type="number">
        `;

        expect(() => handleInputs()).not.toThrow();
    });

    test("allows multiple unnamed non-radio inputs", () => {
        document.body.innerHTML = `
            <input type="text">
            <textarea></textarea>
        `;

        expect(() => handleInputs()).not.toThrow();
    });

    test("requires radio inputs to have a name", () => {
        document.body.innerHTML = `<input type="radio">`;

        expect(() => handleInputs()).toThrow("All radio inputs must have a 'name' set!");
    });
});
