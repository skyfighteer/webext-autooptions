import { getStoredValue, updateStoredValue } from "../config/config-handler.ts";
import { Option } from "./option-types.ts";
import { InputBase } from "../inputs/input-base.ts";
import { autoOptionsConfig } from "../config.ts";
import { debugLog } from "../utils/log.ts";
import { UserError } from "../utils/error.ts";

export class InputOption {
    readonly input: InputBase;
    readonly category: Option.Category;
    readonly name: string;
    readonly defaultOptionValue: Option.Value | null;

    static options: InputOption[] = [];

    constructor(input: InputBase) {
        this.input = input;
        this.category = this.getCategory;
        this.name = this.getName;
        this.defaultOptionValue = this.getDefaultOptionValue;

        this.addValueChangeEL();
        InputOption.options.push(this);
    }
    
    // ----- INIT -------

    private get getCategory() {
        const category = this.input.getAOProperty("category");
        return category;
    }

    private get getName() {
        const name = this.input.el.name;

        if (this.input.isRadio) {
            if (!name) {
                throw new UserError("All radio inputs must have a 'name' set!", this.input.el);
            }
            return name;
        } else {
            const isDuplicateName = name && InputOption.options.some(option =>
                !option.input.isRadio &&
                option.category === this.category &&
                option.name === name
            );
            if (isDuplicateName) {
                throw new UserError(`There is already an input with the same 'name' '${name}' in the same category.`, this.input.el);
            }
            return name;
        }
    }

    private get getDefaultOptionValue() {
        // special handling for radios here
        if (this.input.isRadio) {
            return this.input.hasAOProperty("default") ? this.getOptionValue : null;
        }

        return this.input.defaultValue;
    }

    public async setUI() {
        this.input.setDisplayedValue = this.getStoredOptionValue();
    }

    private addValueChangeEL() {
        if (!autoOptionsConfig.autoSaveOnChange) return;

        // save new value upon change
        this.input.el.addEventListener("change", async () => {
            debugLog("Storing", this.input.el);
            await this.storeOptionValue();
        });
    }

    // ------ CONFIG -------

    /**
     * Store the current value of the input in the Chrome Storage.
    */
    public async storeOptionValue() {
        debugLog("details: ", {
            category: this.category,
            name: this.name,
            value: this.getOptionValue
        })

        await updateStoredValue({
            category: this.category,
            name: this.name,
            value: this.getOptionValue
        });
    }

    /**
     * Get the stored option-value of input.
     */
    private getStoredOptionValue(): Option.Value {
        return getStoredValue({
            category: this.category,
            name: this.name
        });
    }

    /**
     * Returns the option-value of the input.
     */
    public get getOptionValue(): Option.Value {
        if (this.input.isRadio) {
            return this.input.getRadioValue();
        } else {
            return this.input.getSerializedValue;
        }
    }

    /**
     * Returns true if the current value matches the stored value in storage.
     */
    public get isOnStoredOptionValue(): boolean {
        // skip unchecked radios
        if (this.input.isRadio && !(this.input.el as HTMLInputElement).checked) {
            return true;
        }

        return this.getOptionValue === this.getStoredOptionValue();
    }
}

export async function loadUI() {
    for (const option of InputOption.options) {
        await option.setUI();
    }
}