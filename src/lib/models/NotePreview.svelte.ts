import type { Vector2D } from "@/shared/numeric_utils";
import type NoteColorId from "./NoteColorId.svelte";
import type NoteHighlight from "./NoteHighlight";
import type NoteTitle from "./NoteTitle";
import type { UUID } from "crypto";

export default class NotePreview {
    id: UUID;
    colors: NoteColorId[] = $state([]);
    titles: NoteTitle[] = $state([]);
    highlights: NoteHighlight[] = $state([]);
    content: string = $state('');
    tabularCoordinates: Vector2D = $state([0, 0]);

    constructor(id: UUID, colors: NoteColorId[], titles: NoteTitle[], highlights: NoteHighlight[], content: string,
                tabularCoordinates: Vector2D) {
        this.id = id;
        this.colors = colors;
        this.titles = titles;
        this.highlights = highlights;
        this.content = content.slice(0, 300);
        this.tabularCoordinates = tabularCoordinates;
    }
}