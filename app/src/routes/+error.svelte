<script>
	import { page } from '$app/state';
</script>

<main class="error-container">
	<h1 class="text-white text-5xl pl-6 pt-6">{page.status}</h1>
	<p class="text-white text-xl pl-6 pt-6">{page.error?.message ?? 'Something went wrong.'}</p>
	<a href="/">Go back home</a>
</main>