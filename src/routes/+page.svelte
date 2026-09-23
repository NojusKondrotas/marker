<script lang="ts">
	import NotePreview from "@/components/app/note-preview/NotePreview.svelte";
	import { isMenuLayerActive, MenuLayers, unregisterAllMenus, unregisterMenu } from "@/shared/menu_manager.svelte";
	import NotesStore from "@/stores/NotesStore.js";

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
        let prevRawX = notesSortedX[0]?.tabularCoordinates[0],
            prevCorrectedX = notesSortedX[0]?.tabularCoordinates[0],
            prevRawY = notesSortedY[0]?.tabularCoordinates[1],
            prevCorrectedY = notesSortedY[0]?.tabularCoordinates[1];

        notesSortedX.forEach(note => {
            const rawX = note.tabularCoordinates[0];
            if (rawX - prevRawX >= 1) {
                prevCorrectedX += 1;
            }

            note.correctedTabularCoordinates[0] = prevCorrectedX;
            prevRawX = rawX;
        });

        notesSortedY.map(note => {
            const rawY = note.tabularCoordinates[1];
            if (rawY - prevRawY >= 1) {
                prevCorrectedY += 1;
            }

            note.correctedTabularCoordinates[1] = prevCorrectedY;
            prevRawY = rawY;
        });

        const rows = notesSortedX[notesSortedX.length - 1].correctedTabularCoordinates[0],
              columns = notesSortedY[notesSortedX.length - 1].correctedTabularCoordinates[1];

        return { notes, rows, columns };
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
        class="p-10 h-full overflow-y-auto scrollbar-hide gap-4 grid"
    >
        {#each compressed.notes as note (note.note.id)}
            <NotePreview
                {...note.note}
                correctedTabularCoordinates={note.correctedTabularCoordinates}
                style={4}
            />
        {/each}
    </main>
</div>