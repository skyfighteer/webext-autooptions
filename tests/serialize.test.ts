// @vitest-environment jsdom

import { describe, expect, test } from "vitest";
import { serialize } from "../src/inputs/serialize";

describe("serialize", () => {
  test("serializes checkbox state", () => {
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = true;
    expect(serialize(input)).toBe(true);
  });

  test("serializes range values as numbers", () => {
    const input = document.createElement("input");
    input.type = "range";
    input.value = "42";
    expect(serialize(input)).toBe(42);
  });

  test("serializes multiple select values", () => {
    const select = document.createElement("select");
    select.multiple = true;
    for (const value of ["first", "second"]) {
      const option = document.createElement("option");
      option.value = value;
      if (value === "second") option.selected = true;
      select.append(option);
    }
    expect(serialize(select)).toEqual(["second"]);
  });

  test("serializes textarea text", () => {
    const textarea = document.createElement("textarea");
    textarea.value = "hello";
    expect(serialize(textarea)).toBe("hello");
  });
});
