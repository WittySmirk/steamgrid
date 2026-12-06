<script lang="ts">
    import GridItem from '#lib/components/gridItem.svelte';
    import type { PageProps } from './$types';

	let { data }: PageProps = $props();
    let guesses = $state(9);
    $effect(()=> console.log(data.puzzle))
    const rowClues = $derived(data.puzzle.filter((p) => p.axis == 'row').sort((a,b) => a.position - b.position))
    const colClues = $derived(data.puzzle.filter((p) => p.axis == 'col').sort((a,b) => a.position - b.position))
</script>


<main class="relative flex h-dvh w-full items-center justify-center">
    <h1 class="absolute top-6 left-6 text-5xl text-white">
        SteamGrid {data.date}
    </h1>

    <div
        class="grid w-[min(65vw,75dvh)] aspect-square
               grid-cols-[0.75fr_repeat(3,1fr)]
               grid-rows-[0.75fr_repeat(3,1fr)]
               "
    >
        <div></div>

        {#each colClues as col}
            <div class="flex items-center justify-center p-2 text-center font-bold text-white">
                {col.clue}
            </div>
        {/each}

        {#each rowClues as row, x}
            <div class="flex items-center justify-end p-2 text-right font-bold text-white">
                {row.clue}
            </div>

            {#each { length: 3 }, y}
                <GridItem {x} {y} prompt1={colClues[y].clue!} prompt2={rowClues[x].clue!}/>
            {/each}
        {/each}
    </div>

    <div class="absolute right-[5%] top-1/2 -translate-y-1/2 text-center text-white">
        <h1 class="text-5xl font-bold">{guesses}</h1>
        <h2 class="text-2xl">Guesses Remaining</h2>
    </div>
</main>