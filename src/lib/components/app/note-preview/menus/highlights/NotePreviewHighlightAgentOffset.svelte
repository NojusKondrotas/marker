<script lang="ts">
	import Badge from "@/components/ui/badge/badge.svelte";
    import Button from "@/components/ui/button/button.svelte";
	import type NoteHighlight from "@/models/NoteHighlight";
    import CornerRightUp from '@lucide/svelte/icons/corner-right-up';

    type Props = Pick<InstanceType<typeof NoteHighlight>, 'offset' | 'length'>;
    const props: Props = $props();
</script>

<span class="flex items-center gap-x-0.5 cursor-default">
    <Badge class="min-w-[8ch] h-fit text-[0.6rem] justify-start px-1 bg-gray-100" variant="outline">{props.offset}; {props.length}</Badge>
    <Button class="w-2 h-0.5 box-content p-1.5 cursor-pointer transition-none" variant="link" size="icon-xs"><CornerRightUp strokeWidth={1.5} /></Button>
</span>