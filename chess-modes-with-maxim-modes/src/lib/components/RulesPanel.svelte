<script>
	import { slide } from 'svelte/transition';

	/** rules — строка или массив строк (абзацев) из $lib/modes/*.js */
	let { rules, open = $bindable(false), title = 'Правила' } = $props();

	const reduce =
		typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
	const paragraphs = $derived(Array.isArray(rules) ? rules : [rules]);
</script>

{#if open}
	<aside
		id="rules-panel"
		class="rules-panel"
		aria-label={title}
		transition:slide={{ axis: 'x', duration: reduce ? 0 : 220 }}
	>
		<header>
			<h2>{title}</h2>
			<button type="button" class="close" aria-label="Закрыть правила" onclick={() => (open = false)}>
				×
			</button>
		</header>
		{#each paragraphs as p}
			<p>{p}</p>
		{/each}
	</aside>
{/if}

<style>
	.rules-panel {
		box-sizing: border-box;
		flex: 1 1 260px;
		max-width: 360px;
		padding: 14px 16px;
		background: rgba(255, 255, 255, 0.85);
		border: 1px solid rgba(0, 0, 0, 0.15);
		border-radius: 10px;
		color: #222;
		font: 14px/1.5 system-ui, sans-serif;
		overflow: hidden;
	}
	header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 6px;
	}
	h2 {
		margin: 0;
		font-size: 16px;
	}
	p {
		margin: 0 0 8px;
	}
	.close {
		all: unset;
		cursor: pointer;
		font-size: 22px;
		line-height: 1;
		padding: 0 6px;
		border-radius: 4px;
	}
	.close:focus-visible {
		outline: 2px solid #3b6fd4;
	}
</style>
