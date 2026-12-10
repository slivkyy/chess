import { writable, derived } from 'svelte/store';

/** @typedef {'error'|'warning'|'info'|'success'} ToastType */

export const MAX_VISIBLE = 3; // остальные ждут в очереди

const toasts = writable([]);
let nextId = 1;

/**
 * Показать уведомление. Заменяет alert(msg).
 * @param {string} message
 * @param {ToastType} [type='info']
 * @param {number} [duration=4000] мс, 0 — не закрывать автоматически
 */
export function showToast(message, type = 'info', duration = 4000) {
	const id = nextId++;
	toasts.update((list) => [...list, { id, message: String(message), type, duration }]);
	return id;
}

export function dismissToast(id) {
	toasts.update((list) => list.filter((t) => t.id !== id));
}

/** Удобные шорткаты */
export const toast = {
	error: (m, d) => showToast(m, 'error', d),
	warning: (m, d) => showToast(m, 'warning', d),
	info: (m, d) => showToast(m, 'info', d),
	success: (m, d) => showToast(m, 'success', d)
};

/** Только те, что показываются сейчас (первые MAX_VISIBLE); таймер стартует при показе. */
export const visibleToasts = derived(toasts, ($t) => $t.slice(0, MAX_VISIBLE));
export const queuedCount = derived(toasts, ($t) => Math.max(0, $t.length - MAX_VISIBLE));
