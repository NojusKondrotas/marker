import type { UUID } from "crypto";
import ColorHex from "./ColorHex";

export default class NoteColorId {
    id: UUID;
    hex: ColorHex = $state(new ColorHex('ffffff'));

    constructor(hex: ColorHex, id?: UUID) {
        this.id = id ? id : crypto.randomUUID();
        this.hex = hex;
    }
}