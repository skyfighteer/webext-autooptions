// https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input

// -- TYPE --

export type HTMLInputElementExtended = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

export const INPUT_ELEMENT_SELECTORS_EXTENDED = ["input", "select", "textarea"] as const;

export const SUPPORTED_INPUT_TYPES = [
  "checkbox",
  "color",
  "date",
  "datetime-local",
  "email",
  "month",
  "number",
  "radio",
  "range",
  "tel",
  "text",
  "time",
  "url",
  "week",
  "select-one",
  "select-multiple",
  "textarea"
] as const;

export const UNSUPPORTED_INPUT_TYPES = [
    "button", // not actually an input
    "file",   // can't save into chrome storage
    "hidden", // should not be saved 
    "submit", // not actually an input
    "image",  // not actually an input
    "reset",  // not actually an input
    "password", // confidential
    "search" // should not be saved
] as const;

export type SupportedInputType = typeof SUPPORTED_INPUT_TYPES[number]

type UnsupportedInputType = typeof UNSUPPORTED_INPUT_TYPES[number];

const INPUT_TYPES = [
  ...SUPPORTED_INPUT_TYPES,
  ...UNSUPPORTED_INPUT_TYPES,
];

export type InputType = typeof INPUT_TYPES[number];

// -- VALUE --

// the default input type map HTML uses
export type DefaultInputTypeMap = {
  [K in SupportedInputType]: K extends "checkbox" | "radio" ? boolean : string;
};

// serialized input type map
// important: the same input type must have a single value type
// "number" input type is string because it might be empty
export type SerializedInputTypeMap = {
  [K in SupportedInputType]:
    K extends "checkbox" ? boolean :
    K extends "range" ? number :
    K extends "select-one" ? string :
    K extends "select-multiple" ? string[] :
    string;
};

export type SerializedInputValue = SerializedInputTypeMap[keyof SerializedInputTypeMap];