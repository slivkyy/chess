<script>
	import { theme, themes } from '$lib/stores/theme.js';
</script>

<div class="switcher" role="group" aria-label="Тема оформления">
	{#each themes as t (t.id)}
		<button
			type="button"
			class="swatch"
			class:active={$theme === t.id}
			style:background={t.swatch}
			title={t.label}
			aria-label={t.label}
			aria-pressed={$theme === t.id}
			onclick={() => theme.set(t.id)}
		></button>
	{/each}
</div>

<style>
	.switcher {
		position: fixed;
		top: 12px;
		left: 12px;
		z-index: 900;
		display: flex;
		gap: 8px;
		padding: 6px 8px;
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.7);
		backdrop-filter: blur(6px);
		box-shadow: 0 1px 6px rgba(0, 0, 0, 0.15);
	}
	.swatch {
		width: 24px;
		height: 24px;
		padding: 0;
		border-radius: 50%;
		border: 1px solid rgba(0, 0, 0, 0.25);
		cursor: pointer;
		transition: transform 0.15s ease, box-shadow 0.15s ease;
	}
	.swatch:hover {
		transform: scale(1.12);
	}
	.swatch:focus-visible {
		outline: 2px solid #3b6fd4;
		outline-offset: 2px;
	}
	.swatch.active {
		box-shadow: 0 0 0 2px #fff, 0 0 0 4px #333;
	}
	@media (prefers-reduced-motion: reduce) {
		.swatch {
			transition: none;
		}
	}
</style>
