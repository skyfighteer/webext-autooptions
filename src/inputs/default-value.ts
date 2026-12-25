import { DefaultInputTypeMap, SupportedInputType } from "./input-types"

// get the default range of an HTMLInputElement (type="range")
function getDefaultRange(input: HTMLInputElement) {
    const min = Number(input.min);
    const max = Number(input.max);

    // https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/range#:~:text=min%20attribute.%20The-,algorithm,-for%20determining%20the
    let defaultValue;
    if (max < min) {
        defaultValue = min;
    } else {
        // https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/range#:~:text=value%2C%20preferring%20to-,round%20numbers%20up,-when%20there%20are
        defaultValue = Math.round(min + (max - min) / 2)
    }

    return defaultValue.toString();
}

export function getDefaultInputValue(inputEl: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) {
    if (inputEl instanceof HTMLSelectElement) {
        return inputEl.type === "select-multiple"
            ? Array.from(inputEl.options).filter(option => option.selected).map(option => option.value)
            : inputEl.value;
    }

    if (inputEl instanceof HTMLTextAreaElement) {
        return inputEl.value;
    }

    const defaultInputValues: DefaultInputTypeMap = {
        "checkbox": false,
        "radio": false,
        "color": "#000000",
        "date": "",
        "datetime-local": "",
        "email": "",
        "month": "",
        "number": "",
        "range": getDefaultRange(inputEl),
        "tel": "",
        "text": "",
        "time": "",
        "url": "",
        "week": "",
        "textarea": "",
        "select-one": "",
        "select-multiple": ""
    }

    const defaultValue = defaultInputValues[inputEl.type as SupportedInputType];
    return inputEl.type === "range" ? Number(defaultValue) : defaultValue;
}