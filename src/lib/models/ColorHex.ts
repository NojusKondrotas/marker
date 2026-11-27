import { isValidColorHex } from "@/shared/color_utils";

export default class ColorHex {
    #hex: string;
    
    constructor(hex: string) {
        this.#hex = hex;

        if (!this.#hex.startsWith('#'))
            this.#hex = '#' + this.#hex;
        
        if (!isValidColorHex(this.#hex)) {
            this.#hex = "#f25004";
        }
    }

    toString(): string {
        return this.#hex;
    }

    toValue(): string {
        return this.#hex.slice(1);
    }
}