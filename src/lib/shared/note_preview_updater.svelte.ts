import ColorHex from "@/models/ColorHex";
import NoteColorId from "@/models/NoteColorId.svelte";
import NotesStore from "@/stores/NotesStore";
import { get } from "svelte/store";

export function removeColor(id: string, colorIdx: number): boolean {
    const allNotes = get(NotesStore);
    const noteIdx = allNotes.findIndex((note) => note.id === id);
    if (noteIdx === -1)
        return false;
    const note = allNotes[noteIdx];
    if (colorIdx < 0 || colorIdx >= note.colors.length)
        return false;

    note.colors.splice(colorIdx, 1);

    return true;
}

export function addColor(id: string): boolean {
    const allNotes = get(NotesStore);
    const noteIdx = allNotes.findIndex((note) => note.id === id);
    if (noteIdx === -1)
        return false;
    const note = allNotes[noteIdx];

    if (note.colors.length === 18)
        return false;
    note.colors.push(new NoteColorId(new ColorHex('f25004')));

    return true;
}

export function updateColor(id: string, colorIdx: number, colorHex: string): boolean {
    const allNotes = get(NotesStore);
    const noteIdx = allNotes.findIndex((note) => note.id === id);
    if (noteIdx === -1)
        return false;
    const note = allNotes[noteIdx];

    if (colorIdx < 0 || colorIdx >= note.colors.length || colorHex.length != 6)
        return false;
    note.colors[colorIdx].hex = new ColorHex(colorHex);

    return true;
}

export function moveColorLeft(id: string, colorIdx: number): boolean {
    const allNotes = get(NotesStore);
    const noteIdx = allNotes.findIndex((note) => note.id === id);
    if (noteIdx === -1)
        return false;
    const note = allNotes[noteIdx];
    if (colorIdx < 0 || colorIdx >= note.colors.length)
        return false;

    if (colorIdx === 0) {
        note.colors.push(note.colors.shift()!);
    } else {
        [note.colors[colorIdx - 1], note.colors[colorIdx]] = [note.colors[colorIdx], note.colors[colorIdx - 1]];
    }

    return true;
}

export function moveColorRight(id: string, colorIdx: number) {
    const allNotes = get(NotesStore);
    const noteIdx = allNotes.findIndex((note) => note.id === id);
    if (noteIdx === -1)
        return false;
    const note = allNotes[noteIdx];
    if (colorIdx < 0 || colorIdx >= note.colors.length)
        return false;

    if (colorIdx === note.colors.length - 1) {
        note.colors.splice(0, 0, note.colors.pop()!);
    } else {
        [note.colors[colorIdx], note.colors[colorIdx + 1]] = [note.colors[colorIdx + 1], note.colors[colorIdx]];
    }
    
    return true;
}