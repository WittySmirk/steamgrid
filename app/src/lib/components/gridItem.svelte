<script lang="ts">
    let {x, y}: {x: number, y: number} = $props();
    function onclick() {
        console.log("clicked " + x + ", " + y);
    }
</script>

<button title={"button for " + x + ", " + "y"} class="aspect-square bg-white border-2 border-black w-64 h-auto text-white text-xl hover:bg-steam-gray" {onclick}></button>