// @vitest-environment jsdom

import { describe, expect, test } from "vitest";
import { getDefaultInputValue } from "../src/inputs/default-value";

describe("getDefaultInputValue", () => {
    test("uses the browser default for a range with no bounds", () => {
        const input = document.createElement("input");
        input.type = "range";

        expect(getDefaultInputValue(input)).toBe("50");
    });

    test("uses the browser default for a bounded range", () => {
        const input = document.createElement("input");
        input.type = "range";
        input.min = "20";
        input.max = "40";

        expect(getDefaultInputValue(input)).toBe("30");
    });

    test("aligns the default to the input step", () => {
        const input = document.createElement("input");
        input.type = "range";
        input.min = "0";
        input.max = "10";
        input.step = "3";

        expect(getDefaultInputValue(input)).toBe("6");
    });

    test("uses the minimum when it exceeds the maximum", () => {
        const input = document.createElement("input");
        input.type = "range";
        input.min = "10";
        input.max = "5";

        expect(getDefaultInputValue(input)).toBe("10");
    });
});
