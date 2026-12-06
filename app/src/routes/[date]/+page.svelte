<script lang="ts">
    import GridItem from '#lib/components/gridItem.svelte';
    import type { PageProps } from './$types';
    type Answer = {
        appId: number;
        name: string;
        imageUrl: string;
    };

    type GameState = {
        guesses: number;
        answers: Record<string, Answer>;
    };


	let { data }: PageProps = $props();

    let storageKey = $derived(`steamgrid-${data.date}`);

    let gameState = $state<GameState>({
        guesses: 9,
        answers: {}
    });

    let loadedKey = $state("");

    const rowClues = $derived(data.puzzle.filter((p) => p.axis == 'row').sort((a,b) => a.position - b.position))
    const colClues = $derived(data.puzzle.filter((p) => p.axis == 'col').sort((a,b) => a.position - b.position))

    $effect(() => {
        const saved = localStorage.getItem(storageKey);

        if (saved) {
            gameState = JSON.parse(saved);
        } else {
            gameState = {
                guesses: 9,
                answers: {}
            }
        }

        loadedKey = storageKey;
    })

    $effect(() => {
        if (loadedKey === storageKey) {
            localStorage.setItem(storageKey, JSON.stringify(gameState));
        }
    })
</script>


<main class="relative flex h-dvh w-full items-center justify-center">
    <h1 class="absolute top-6 left-6 text-5xl text-white">
        SteamGrid {data.date}
    </h1>

    <a class="absolute text-white left-1/2 top-8 text-lg" href="/previous">Previous Grids</a>

    <div
        class="grid h-[85dvh] aspect-2/3
           grid-cols-[0.75fr_repeat(3,1fr)]
           grid-rows-[0.75fr_repeat(3,1fr)]
           "
    >
        <div></div>

        {#each colClues as col}
            <div class="flex items-end justify-center p-2
                        text-center font-bold text-white">
                {col.clue}
            </div>
        {/each}

        {#each rowClues as row, x}
            <div class="flex items-center justify-end p-2
                        text-right font-bold text-white">
                {row.clue}
            </div>

            {#each { length: 3 }, y}
                <GridItem {x} {y} prompt1={colClues[y].clue!} prompt2={rowClues[x].clue!} bind:guesses={gameState.guesses} bind:answer={gameState.answers[`${x},${y}`]}/>
            {/each}
        {/each}
    </div>

    <div class="absolute right-1/6 top-5/9 -translate-y-1/2 text-center text-white">
        <h1 class="text-5xl font-bold">{gameState.guesses}</h1>
        <h2 class="text-2xl">Guesses Remaining</h2>
    </div>
</main>