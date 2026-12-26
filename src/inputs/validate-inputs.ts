import { InputOption } from "../options/input-option";
import { UserError } from "../utils/error";

type InputOptions = InputOption[];

// helpers
function groupRadiosByName(inputOptions: InputOptions): Map<string, InputOption[]> {
    const radios = inputOptions.filter(option => option.input.isRadio);
    return radios.reduce((groupMap, radio) => {
        const groupName = radio.name;
        const group = groupMap.get(groupName);
        if (group) {
            group.push(radio);
        } else {
            groupMap.set(groupName, [radio]);
        }
        return groupMap;
    }, new Map<string, InputOption[]>());
}

function hasNoInputs(inputOptions: InputOptions) {
    return inputOptions.length === 0;
}

// Check if any radio group does not have exactly one default
function hasRadioGroupWithoutDefault(inputOptions: InputOptions): boolean {
    const groups = groupRadiosByName(inputOptions);

    return Array.from(groups.values()).some(group => {
        const defaultCount = group.filter(option => option.input.hasAOProperty("default")).length;
        return defaultCount !== 1;
    });
}

// Check if any radio group has mixed categories
function hasRadioGroupWithMixedCategory(inputOptions: InputOptions): boolean {
    const groups = groupRadiosByName(inputOptions);

    return Array.from(groups.values()).some(group => {
        const categories = group.map(option => option.category);
        return new Set(categories).size > 1;
    });
}

function hasRadioGroupWithDuplicateValue(inputOptions: InputOptions): boolean {
    const groups = groupRadiosByName(inputOptions);

    return Array.from(groups.values()).some(group => {
        const values = group.map(option => option.input.getRadioValue());
        return new Set(values).size !== values.length;
    });
}

export function validateInputs(inputOptions: InputOptions) {
    if (hasNoInputs(inputOptions)) {
        throw new UserError("No supported inputs were found in the document.");
    }

    if (hasRadioGroupWithoutDefault(inputOptions)) {
        throw new UserError("Every radio input group must have a single input with the property 'ao-default'!");
    }

    if (hasRadioGroupWithMixedCategory(inputOptions)) {
        throw new UserError("Every radio input inside the same group must have the same 'ao-category'!");
    }

    if (hasRadioGroupWithDuplicateValue(inputOptions)) {
        throw new UserError("Every radio input inside the same group must have a unique 'ao-value'!");
    }
}
