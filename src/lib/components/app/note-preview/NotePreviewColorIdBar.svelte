<script lang="ts">
	import Button from "@/components/ui/button/button.svelte";
	import ItemContent from "@/components/ui/item/item-content.svelte";
	import ItemDescription from "@/components/ui/item/item-description.svelte";
	import Item from "@/components/ui/item/item.svelte";
	import type NotePreview from "@/models/NotePreview.svelte";
	import NotePreviewColorIdAgent from "./menus/color-ids/NotePreviewColorIdAgent.svelte";

    interface Props {
        id: string;
        noteId: string;
        colors: InstanceType<typeof NotePreview>['colors'];
    }
    const props: Props = $props();
</script>

<section id={props.id} class="flex flex-wrap gap-y-2 gap-x-3 h-fit items-center">
    {#each props.colors as color, idx (color.id)}
    <div class="flex flex-col justify-between h-full">
        <NotePreviewColorIdAgent {...color} {idx} noteId={props.noteId}></NotePreviewColorIdAgent>
    </div>
    {/each}
</section>