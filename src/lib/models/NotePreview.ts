import type { Vector2D } from "@/shared/numeric_utils";
import type NoteColorId from "./NoteColorId";
import type NoteHighlight from "./NoteHighlight";
import type NoteTitle from "./NoteTitle";

export default class NotePreview {
    id: string;
    colors: NoteColorId[];
    titles: NoteTitle[];
    highlights: NoteHighlight[];
    content: string;
    tabularCoordinates: Vector2D;
    correctedTabularCoordinates: Vector2D;

    constructor(id: string, colors: NoteColorId[], titles: NoteTitle[], highlights: NoteHighlight[], content: string,
                tabularCoordinates: Vector2D) {
        this.id = id;
        this.colors = colors;
        this.titles = titles;
        this.highlights = highlights;
        this.content = content.slice(0, 300);
        this.tabularCoordinates = tabularCoordinates;
        this.correctedTabularCoordinates = tabularCoordinates;
    }
}