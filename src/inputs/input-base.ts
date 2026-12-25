import { InputOption } from "../options/input-option";
import { Option } from "../options/option-types";
import { serialize } from "./serialize";
import { INPUT_ELEMENT_SELECTORS_EXTENDED, type InputType, UNSUPPORTED_INPUT_TYPES, type HTMLInputElementExtended } from "./input-types";
import { AOFlagProperty, AOValueProperty, AOPropertyPrefix } from "./ao-properties";
import { getDefaultInputValue } from "./default-value";
import { UserError } from "../utils/error";
import { hasWhiteSpace, hasText } from "../utils/helper";

function handleInputs() {
    const inputElementsExtended = document.querySelectorAll<HTMLInputElementExtended>(INPUT_ELEMENT_SELECTORS_EXTENDED.join(", "));
    const inputElements = Array.from(inputElementsExtended);
    inputElements.forEach(inputElement => new InputBase(inputElement));
}

class InputBase {
    readonly el: HTMLInputElementExtended;
    readonly type: InputType;
    readonly isCheckbox: boolean;
    readonly isRadio: boolean;
    readonly isBoolean: boolean;
    readonly defaultValue: Option.Value;

    constructor(inputElement: HTMLInputElementExtended) {
        this.el = inputElement;
        this.type = inputElement.type as InputType;
        this.isCheckbox = this.type === "checkbox";
        this.isRadio = this.type === "radio";
        this.isBoolean = this.isCheckbox || this.isRadio;
        this.defaultValue = this.getDefaultValue;
        // this.aoProps = getAoProps();

        if (this.isIgnored) {
            return;
        }

        if (this.isValid) {
            new InputOption(this);
        }
    }

    private get isValid() {
        // invalid type
        const propType = this.el.type; // the type property will return "text" on invalid/missing type
        const attrType = this.el.getAttribute("type");
        if (propType === "text" && attrType !== "text") {
            throw new UserError(`'${attrType}' is not a valid 'type' attribute!`, this.el);
        }

        // note: not using the default "value" and "checked" attributes to avoid switching on load from "checked" default to loaded values

        // default checked (property is different from attribute)
        if (this.isBoolean && this.el.hasAttribute("checked")) {
            throw new UserError("Inputs must not have a 'checked' attribute! Use 'ao-checked' instead!", this.el);
        }

        // default value (property is different from attribute)
        if (!this.isBoolean && this.el.hasAttribute("value")) {
            throw new UserError("Inputs must not have a 'value' attribute! Use 'ao-value' instead!", this.el);
        }

        // default on wrong type
        if (!this.isBoolean && this.hasAOProperty('default')) {
            throw new UserError("Only boolean inputs can have the 'default' ao-property!", this.el);
        }

        // value on wrong type
        if (this.isCheckbox && this.getAOProperty('value') !== null) {
            throw new UserError("Checkboxes must not have the 'value' ao-property!", this.el);
        }

        return true;
    }

    private get isIgnored() {
        // is excluded because of its type (using some instead of includes for TS type-check)
        const isTypeUnsupported = UNSUPPORTED_INPUT_TYPES.some(t => t === this.type);

        // is excluded because of dev request
        const isIgnoredByDeveloper = this.hasAOProperty("ignore");

        return isTypeUnsupported || isIgnoredByDeveloper;
    }

    // ********** AO-PROPERTY ***************** //

    // TODO make these constants

    public hasAOProperty(AOProperty: AOFlagProperty) {
        return this.el.hasAttribute(`${AOPropertyPrefix}-${AOProperty}`);
    }

    public getAOProperty(AOProperty: AOValueProperty) {
        const AOPropertyValue = this.el.getAttribute(`${AOPropertyPrefix}-${AOProperty}`);
    
        if (AOPropertyValue === null) {
            return null; // No attribute found
        }
    
        if (!hasText(AOPropertyValue)) {
            return null;
        }

        if (AOProperty === "category" && hasWhiteSpace(AOPropertyValue)) {
            throw new UserError("The category of an input must not contain any whitespace.", this.el);
        }
    
        return AOPropertyValue;
    }

    // ********** CURRENT-VALUE ***************** //
    
    public set setDisplayedValue(optionValue: Option.Value) {
        // optionvalue = deserialize()

        if (this.isCheckbox) {
            (this.el as HTMLInputElement).checked = optionValue as boolean;
        } else if (this.isRadio) {
            const radioValue = this.getRadioValue();
            (this.el as HTMLInputElement).checked = radioValue === optionValue;
        } else if (this.el instanceof HTMLInputElement || this.el instanceof HTMLTextAreaElement) {
            this.el.value = String(optionValue);
        } else if (this.el instanceof HTMLSelectElement) {
            if (this.el.multiple && Array.isArray(optionValue)) {
                const selectedValues = new Set(optionValue);
                Array.from(this.el.options).forEach(option => {
                    option.selected = selectedValues.has(option.value);
                });
            } else {
                this.el.value = String(optionValue);
            }
        }
    }

    // get serialized value
    public get getSerializedValue(): Option.Value {
        return serialize(this.el);
    }

    public getRadioValue(): string {
        if (!this.isRadio) {
            throw new UserError("This input is not a radio.", this.el);
        }

        const aoValue = this.getAOProperty("value");
        if (aoValue !== null) {
            return aoValue;
        }

        if ((this.el as HTMLInputElement).value) {
            return (this.el as HTMLInputElement).value;
        }

        return this.el.id;
    }

    //**** DEFAULT VALUE OF INPUT ******/

    private get getDefaultValue(): Option.Value {
        const defaultValue = getDefaultInputValue(this.el);

        if (this.isBoolean) {
            return this.hasAOProperty("default") ? true : defaultValue;
        }

        const configuredValue = this.getAOProperty("value");
        const value = configuredValue ?? defaultValue;

        if (this.el instanceof HTMLSelectElement && this.el.multiple) {
            if (typeof value === "string") {
                try {
                    const parsed = JSON.parse(value);
                    if (Array.isArray(parsed)) return parsed as string[];
                } catch {
                    return value === "" ? [] : value.split(",").map(item => item.trim());
                }
            }
            return Array.isArray(value) ? value : [String(value)];
        }

        if (this.type === "range") {
            return typeof value === "number" ? value : Number(value);
        }

        return value;
    }
}

export { handleInputs }
export type { InputBase }