<script lang="ts">
    import Modal from "./searchModal.svelte";

    type Answer = {
        appId: number;
        name: string;
        imageUrl: string;
    };

    let modal: Modal;
    let pending = $state(false);

    let {
        x,
        y,
        prompt1,
        prompt2,
        guesses = $bindable(),
        answer = $bindable()
    }: {
        x: number;
        y: number;
        prompt1: string;
        prompt2: string;
        guesses: number;
        answer: Answer | undefined;
    } = $props();

    async function handleGuess(game: { appId: number; name: string }) {
        if (guesses <= 0 || answer || pending) return;

        pending = true;

        try {
            const resp = await fetch(
                `/api/guess/${x+1}/${y+1}/${game.appId}`
            );

            if (!resp.ok) return;

            const j: Answer | null = await resp.json();

            if (guesses <= 0 || answer) return;

            guesses--;

            if (j?.appId) {
                answer = j;
            }
        } finally {
            pending = false;
        }
    }
</script>

{#if !answer}
    <button
        title={`button for ${x}, ${y}`}
        onclick={() => modal.open()}
        class="w-full h-full min-w-0 min-h-0
               bg-white border-2 border-black
               cursor-pointer hover:bg-steam-gray
               transition-colors"
        disabled={guesses <= 0 || pending}
    ></button>
{:else}
    <img
        src={answer.imageUrl}
        alt="Game cover"
        class="w-full h-full min-w-0 min-h-0
               object-cover border-2 border-black"
    />
{/if}

<Modal bind:this={modal} onSubmit={handleGuess} {prompt1} {prompt2} />