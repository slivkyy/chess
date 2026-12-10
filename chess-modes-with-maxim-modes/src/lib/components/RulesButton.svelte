<script>
	let { open = $bindable(false), label = 'Правила' } = $props();
</script>

<button
	type="button"
	class="rules-btn"
	class:active={open}
	aria-expanded={open}
	aria-controls="rules-panel"
	onclick={() => (open = !open)}
>
	<span aria-hidden="true">ℹ</span>
	{label}
</button>

<style>
	.rules-btn {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 4px 12px;
		font: 500 14px system-ui, sans-serif;
		color: #333;
		background: rgba(255, 255, 255, 0.75);
		border: 1px solid rgba(0, 0, 0, 0.25);
		border-radius: 999px;
		cursor: pointer;
		vertical-align: middle;
	}
	.rules-btn:hover,
	.rules-btn.active {
		background: #fff;
		border-color: #333;
	}
	.rules-btn:focus-visible {
		outline: 2px solid #3b6fd4;
		outline-offset: 2px;
	}
</style>
