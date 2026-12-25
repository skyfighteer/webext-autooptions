import { HTMLInputElementExtended, SerializedInputValue } from "./input-types";

export function serialize(el: HTMLInputElementExtended): SerializedInputValue {
    if (el instanceof HTMLInputElement) {
        switch (el.type) {
            case "checkbox":
            case "radio":
                return el.checked;
            case "range":
                return el.value === "" ? 0 : Number(el.value);
            default:
                return el.value;
        }
    }

    else if (el instanceof HTMLTextAreaElement) {
        return el.value;
    }

    else if (el instanceof HTMLSelectElement) {
        switch (el.type) {
            case "select-one":
                return el.value;
            case "select-multiple":
                return Array.from(el.options).filter(option => option.selected).map(option => option.value);
        }
    }

    // typescript
    throw new Error("Unreachable");
}

export function deserialize() {

}