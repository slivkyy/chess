<script>
	import favicon from '$lib/assets/favicon.svg';
	import ThemeSwitcher from '$lib/components/ThemeSwitcher.svelte';
	import Toast from '$lib/components/Toast.svelte';
	import '$lib/stores/theme.js'; // применяет сохранённую тему сразу при загрузке

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="icon" type="image/svg+xml" href={favicon} />
</svelte:head>

<ThemeSwitcher />
<Toast />

{@render children()}

<style>
	:global(html),
	:global(body) {
		min-height: 100vh;
		margin: 0;
	}
	:global(body) {
		background: var(--page-bg, #ffffff);
		background-attachment: fixed;
		color: var(--page-text, CanvasText);
	}
	/* красный статус на тёмном фоне недостаточно контрастен */
	:global(html[data-theme='dark'] .status) {
		color: #ff8a80;
	}
</style>
