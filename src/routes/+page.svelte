<script lang="ts">
	import NotePreview from "@/components/app/note-preview/NotePreview.svelte";
	import { isMenuLayerActive, MenuLayers, unregisterAllMenus, unregisterMenu } from "@/shared/menu_manager.svelte";
	import type { Vector2D } from "@/shared/numeric_utils";
	import NotesStore from "@/stores/NotesStore.js";
	import { SvelteMap } from "svelte/reactivity";

    const notes = $derived($NotesStore);
    const notesSortedX = $derived(notes.toSorted((a, b) => {
        const xDiff = a.tabularCoordinates[0] - b.tabularCoordinates[0];
        if (xDiff != 0)
            return xDiff;
        return a.tabularCoordinates[1] - b.tabularCoordinates[1];
    }));
    const notesSortedY = $derived(notes.toSorted((a, b) => {
        const yDiff = a.tabularCoordinates[1] - b.tabularCoordinates[1];
        if (yDiff != 0)
            return yDiff;
        return a.tabularCoordinates[0] - b.tabularCoordinates[0];
    }));

    const compressed = $derived.by(() => {
        if (notes.length === 0)
            return { notes: [], rows: 0, columns: 0 };

        const correctedX = new SvelteMap<string, number>();
        const correctedY = new SvelteMap<string, number>();

        let prevRawX = notesSortedX[0].tabularCoordinates[0],
            prevCorrectedX = 1,
            prevRawY = notesSortedY[0].tabularCoordinates[1],
            prevCorrectedY = 1;

        notesSortedX.forEach(note => {
            const rawX = note.tabularCoordinates[0];
            if (rawX - prevRawX >= 1) {
                prevCorrectedX += 1;
            }

            correctedX.set(note.id, prevCorrectedX);
            prevRawX = rawX;
        });

        notesSortedY.forEach(note => {
            const rawY = note.tabularCoordinates[1];
            if (rawY - prevRawY >= 1) {
                prevCorrectedY += 1;
            }

            correctedY.set(note.id, prevCorrectedY);
            prevRawY = rawY;
        });

        return {
            notes: notes.map(note => ({
                note,
                correctedTabularCoordinates: [correctedX.get(note.id), correctedY.get(note.id)] as Vector2D
            })),
            rows: correctedY.get(notesSortedY[notesSortedY.length - 1].id),
            columns: correctedX.get(notesSortedX[notesSortedX.length - 1].id)
        };
    });

    function handleStrayClick(e: MouseEvent) {
        e.stopPropagation();

        if (isMenuLayerActive(MenuLayers.NoteColorIdMenu))
            unregisterMenu(MenuLayers.NoteColorIdMenu);
        else
            unregisterAllMenus();
    }
</script>

<svelte:window onclick={handleStrayClick}/>

<div class="p-0 m-0 w-screen h-screen">
    <main
        style="
            grid-template-rows: repeat({compressed.rows}, max-content);
            grid-template-columns: repeat({compressed.columns}, max-content);
        "
        class="p-10 h-full overflow-y-auto scrollbar-hide gap-x-[32px] gap-y-[76px] grid"
    >
        {#each compressed.notes as note (note.note.id)}
            <NotePreview
                id={note.note.id}
                colors={note.note.colors}
                titles={note.note.titles}
                highlights={note.note.highlights}
                content={note.note.content}
                correctedTabularCoordinates={note.correctedTabularCoordinates}
            />
        {/each}
    </main>
</div>