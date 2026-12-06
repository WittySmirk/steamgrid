<script lang="ts">
    import GridItem from '#lib/components/gridItem.svelte';
    import type { PageProps } from './$types';

	let { data }: PageProps = $props();
    $effect(() => console.log(data.post))
    let guesses = $state(9);
</script>


<h1 class="text-5xl text-white">Hello {data.post[0].hello}</h1>
<span class="flex justify-center items-center w-auto h-screen">
    <span class="grid grid-cols-3 grid-rows-3">
        {#each {length: 3}, x}
            {#each {length: 3}, y}
                <GridItem {x} {y} />
            {/each}
        {/each}
    </span>
</span>
<div class="text-center  text-white absolute right-1/8 top-1/2">
    <h1 class="text-5xl">{guesses}</h1>
    <h2 class="text-2xl">Guesses Remaining</h2>
</div>

