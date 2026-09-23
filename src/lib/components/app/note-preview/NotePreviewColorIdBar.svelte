<script lang="ts">
	import Button from "@/components/ui/button/button.svelte";
	import ItemContent from "@/components/ui/item/item-content.svelte";
	import ItemDescription from "@/components/ui/item/item-description.svelte";
	import Item from "@/components/ui/item/item.svelte";
	import type NotePreview from "@/models/NotePreview.svelte";

    interface Props {
        colors: InstanceType<typeof NotePreview>['colors'];
    }
    const props: Props = $props();
</script>

<section class="flex flex-wrap gap-y-2 gap-x-3 h-fit items-center">
    {#each props.colors as color (color.id)}
    <div class="flex flex-col justify-between h-full">
        <Button style="background-color: {color.hex.toString()};" class="w-4 h-4 active:not-aria-[haspopup]:translate-y-0" size="icon" variant="outline"></Button>
        <Item class="p-0">
            <ItemContent>
                <ItemDescription class="text-[0.65rem] cursor-default">
                    {color.hex.toString()}
                </ItemDescription>
            </ItemContent>
        </Item>
    </div>
    {/each}
</section>