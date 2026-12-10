<script>
	/** rules — строка или массив строк (абзацев) из $lib/modes/*.js */
	let { rules, open = $bindable(false), title = 'Правила' } = $props();

	const paragraphs = $derived(Array.isArray(rules) ? rules : [rules]);
</script>

{#if open}
	<aside
		id="rules-panel"
		class="rules-panel"
		aria-label={title}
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
	/* Панель «висит» справа от доски и не влияет на раскладку: доска не двигается.
	   Родитель (.board-wrap) должен иметь position: relative. */
	.rules-panel {
		position: absolute;
		top: 20px; /* верхний отступ доски (margin: 20px auto в SharedBoard) */
		left: 100%;
		margin-left: 24px;
		width: 300px;
		text-align: left;
		box-sizing: border-box;
		padding: 14px 16px;
		background: rgba(255, 255, 255, 0.85);
		border: 1px solid rgba(0, 0, 0, 0.15);
		border-radius: 10px;
		color: #222;
		font: 14px/1.5 system-ui, sans-serif;
		overflow: hidden;
	}
	/* Узкий экран: места справа нет — панель уходит под доску */
	@media (max-width: 1060px) {
		.rules-panel {
			position: static;
			margin: 0 auto 16px;
			width: min(92vw, 400px);
		}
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
