<script lang="ts">
    import type {PageProps} from "./$types";

	let { data }: PageProps = $props();
</script>

<h1 class="pt-6 pl-6 text-5xl text-white">Previous Grids</h1>

<div class="pt-6 pl-6">
    {#each data.puzzles as p}
        <a class="text-white text-xl" href={"/" + p.date}>Steam Grid {p.date}</a>
    {/each}
</div>
