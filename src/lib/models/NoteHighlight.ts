import { type UUID } from "crypto";

export default class NoteHighlight {
    id: UUID;
    offset: number;
    contents: string;

    constructor(offset: number, contents: string, id?: UUID) {
        this.id = id ?? crypto.randomUUID();
        this.offset = offset;
        this.contents = contents;
    }
}