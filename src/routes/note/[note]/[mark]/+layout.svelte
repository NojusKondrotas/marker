<script lang="ts">
	import '../../../layout.css';

	let { children } = $props();
</script>

<div class="flex flex-col items-center w-screen h-screen">
	<div class="w-full h-[5%] shrink-0"></div>
	<main class="w-full no-scrollbar overflow-y-auto">
		{@render children()}
	</main>
	<div class="w-full h-[5%] shrink-0"></div>
</div>