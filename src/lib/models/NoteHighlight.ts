import { type UUID } from "crypto";

export default class NoteHighlight {
    id: UUID;
    offset: number;
    length: number;
    contents: string;

    constructor(offset: number, length: number, contents: string, id?: UUID) {
        this.id = id ?? crypto.randomUUID();
        this.offset = offset;
        this.length = length;
        this.contents = contents;
    }
}