<script>
	import { fly, fade } from 'svelte/transition';
	import { visibleToasts, queuedCount, dismissToast } from '$lib/stores/notifications.js';

	const reduce =
		typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
	const dur = reduce ? 0 : 200;

	/** Action: автозакрытие стартует, когда toast реально показан (не пока он в очереди). */
	function autoDismiss(node, { id, duration }) {
		if (!duration) return;
		const timer = setTimeout(() => dismissToast(id), duration);
		return { destroy: () => clearTimeout(timer) };
	}
</script>

<div class="toasts" aria-live="polite" aria-atomic="false">
	{#each $visibleToasts as t (t.id)}
		<div
			class="toast {t.type}"
			role={t.type === 'error' ? 'alert' : 'status'}
			use:autoDismiss={{ id: t.id, duration: t.duration }}
			in:fly={{ y: -16, duration: dur }}
			out:fade={{ duration: dur }}
		>
			<button type="button" class="body" onclick={() => dismissToast(t.id)} title="Закрыть">
				{t.message}
			</button>
		</div>
	{/each}
	{#if $queuedCount > 0}
		<div class="more">ещё {$queuedCount}</div>
	{/if}
</div>

<style>
	.toasts {
		position: fixed;
		top: 12px;
		left: 50%;
		transform: translateX(-50%);
		z-index: 1000;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 8px;
		width: min(92vw, 420px);
		pointer-events: none; /* не мешает доске */
	}
	.toast {
		pointer-events: auto;
		width: 100%;
		background: rgba(0, 0, 0, 0.75);
		border-left: 4px solid var(--c);
		border-radius: 8px;
		box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
		backdrop-filter: blur(4px);
	}
	.body {
		all: unset;
		box-sizing: border-box;
		display: block;
		width: 100%;
		padding: 10px 14px;
		color: var(--t);
		font: 500 14px/1.4 system-ui, sans-serif;
		cursor: pointer;
	}
	.body:focus-visible {
		outline: 2px solid #fff;
		outline-offset: -2px;
	}
	.error   { --c: #e5484d; --t: #ff8a8a; }
	.warning { --c: #f5a524; --t: #ffc766; }
	.info    { --c: #4c8dff; --t: #e8eefc; }
	.success { --c: #30a46c; --t: #8ee6b5; }
	.more {
		font: 12px system-ui, sans-serif;
		color: #fff;
		background: rgba(0, 0, 0, 0.55);
		padding: 2px 10px;
		border-radius: 999px;
	}
</style>
