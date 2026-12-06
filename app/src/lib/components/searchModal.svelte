<script lang="ts">
    type Game = {
        appId: number;
        name: string;
    };

    let { onSubmit, prompt1, prompt2 }: {
        onSubmit: (game: Game) => void;
        prompt1: string;
        prompt2: string;
    } = $props();

    let dialog: HTMLDialogElement;
    let search = $state("");
    let results = $state<Game[]>([]);
    let loading = $state(false);
    let error = $state(false);

    export function open() {
        search = "";
        results = [];
        dialog.showModal();
    }

    $effect(() => {
        const query = search.trim();

        results = [];
        error = false;
        loading = false;

        if (query.length < 3) return;

        loading = true;

        const controller = new AbortController();

        const timeout = setTimeout(async () => {
            try {
                const response = await fetch(
                    `/api/search?q=${encodeURIComponent(query)}`,
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error("Search failed");
                }

                const games: Game[] = await response.json();

                if (!controller.signal.aborted) {
                    results = games;
                }
            } catch (err) {
                if (!controller.signal.aborted) {
                    error = true;
                }
            } finally {
                if (!controller.signal.aborted) {
                    loading = false;
                }
            }
        }, 250);

        return () => {
            clearTimeout(timeout);
            controller.abort();
        };
    });

    function selectGame(game: Game) {
        onSubmit(game);
        dialog.close();
    }
</script>

<dialog
    bind:this={dialog}
    onclose={() => search = ""}
    onclick={(event) => {
        const rect = dialog.getBoundingClientRect();

        if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        ) {
            dialog.close();
        }
    }}
    class="m-auto w-[90%] max-w-2xl max-h-[85dvh] overflow-y-auto
           bg-white p-0 shadow-2xl shadow-black/60
           backdrop:bg-black/60 backdrop:backdrop-blur-sm"
>
    <div class="relative bg-steam-blue px-12 py-7 text-center text-white">
        <h2 class="text-3xl font-bold">Guess a Game!</h2>

        <h3 class="mt-2 text-xl font-medium text-white/80">
            {prompt1} &times; {prompt2}
        </h3>

        <button
            onclick={() => dialog.close()}
            class="absolute top-4 right-5 cursor-pointer
                   text-4xl text-white/70 transition-colors
                   hover:text-white"
            aria-label="Close"
        >
            &times;
        </button>
    </div>

    <div class="bg-white p-8">
        <input
            bind:value={search}
            type="text"
            placeholder="Enter a game title..."
            aria-label="Game title"
            autocomplete="off"
            class="w-full border-2 border-neutral-300
                   bg-white px-5 py-4 text-xl text-neutral-900
                   placeholder:text-neutral-400
                   outline-none transition-colors
                   focus:border-steam-blue"
        />

        <div class="mt-4 h-72 overflow-y-auto">
            {#if loading}
                <p class="mt-8 text-center text-neutral-400">
                    Searching...
                </p>
            {:else if error}
                <p class="mt-8 text-center text-red-500">
                    Something went wrong. Please try again.
                </p>
            {:else if results.length === 0}
                <p class="mt-8 text-center text-neutral-400">
                    No games found
                </p>
            {:else}
                {#each results as game (game.appId)}
                    <button
                        onclick={() => selectGame(game)}
                        class="flex w-full cursor-pointer items-center
                               border-b border-neutral-200 px-5 py-4
                               text-left text-lg font-medium text-neutral-800
                               transition-colors duration-100
                               hover:bg-neutral-100"
                    >
                        {game.name}
                    </button>
                {/each}
            {/if}
        </div>
    </div>
</dialog>