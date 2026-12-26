import { DefaultInputTypeMap, SupportedInputType } from "./input-types"

function getDefaultRange(input: HTMLInputElement) {
    const parsedMin = Number(input.min);
    const parsedMax = Number(input.max);
    const min = input.min !== "" && Number.isFinite(parsedMin) ? parsedMin : 0;
    const max = input.max !== "" && Number.isFinite(parsedMax) ? parsedMax : 100;

    if (max < min) {
        return min.toString();
    }

    const midpoint = min + (max - min) / 2;
    if (input.step === "any") {
        return midpoint.toString();
    }

    const parsedStep = Number(input.step);
    const step = input.step !== "any" && parsedStep > 0 && Number.isFinite(parsedStep)
        ? parsedStep
        : 1;
    const defaultValue = min + Math.round((midpoint - min) / step) * step;
    return Math.min(defaultValue, max).toString();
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

    if (inputEl.type === "range") {
        return getDefaultRange(inputEl);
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
    return defaultValue;
}