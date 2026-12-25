import { SerializedInputValue } from "../inputs/input-types";

export namespace Option {
    export type Category = string | null;
    export type Name = string;
    export type Value = SerializedInputValue;
}

export interface Setting {
    category: Option.Category;
    name: Option.Name;
    value: Option.Value;
}

export type Configuration = Setting[];