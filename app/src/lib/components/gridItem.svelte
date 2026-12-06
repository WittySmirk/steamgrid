<script lang="ts">
    import Modal from "./searchModal.svelte";

    let modal: Modal;
    let {x, y, prompt1, prompt2}: {x: number, y: number, prompt1: string, prompt2: string} = $props();

    function handleGuess(game: {appId: number, name: string}) {
        console.log("clicked: " + x + ", " + y + ", guessed: ", game);
    }
</script>

<button
    title={"button for " + x + ", " + "y"}
    onclick={() => modal.open()}
    class="aspect-square bg-white border-2 border-black w-64 h-auto text-white text-xl hover:bg-steam-gray"
>
</button>

<Modal bind:this={modal} onSubmit={handleGuess} {prompt1} {prompt2} />