<script lang="ts">
    let {x, y}: {x: number, y: number} = $props();
    function onclick() {
        console.log("clicked " + x + ", " + y);
    }
</script>


<div class="aspect-square bg-white border-2 border-black w-64 h-auto text-white text-xl hover:bg-steam-gray" {onclick}>

</div>