import { writable } from 'svelte/store';
import { browser } from '$app/environment';

/** Список тем. `bg` попадает в CSS-переменную --page-bg (значение для `background`). */
export const themes = [
	{ id: 'original', label: 'Оригинальный белый', bg: '#ffffff', swatch: '#ffffff' },
	{ id: 'beige', label: 'Мягкий беж', bg: '#f3ead9', swatch: '#f3ead9' },
	{
		id: 'grey',
		label: 'Светло-серый с текстурой',
		bg: '#eceef0 repeating-linear-gradient(45deg, rgba(0,0,0,0.035) 0 2px, transparent 2px 7px)',
		swatch: '#e2e5e8'
	},
	{
		id: 'dark',
		label: 'Тёмно-серый с текстурой',
		bg: '#383b40 repeating-linear-gradient(45deg, rgba(255,255,255,0.045) 0 2px, transparent 2px 7px)',
		swatch: '#383b40',
		text: '#ececec' // светлый текст на тёмном фоне
	},
	{ id: 'mint', label: 'Приглушённый мятный', bg: '#dcebe3', swatch: '#dcebe3' },
	{
		id: 'peach',
		label: 'Тёплый персиковый градиент',
		bg: 'linear-gradient(160deg, #fdeee1 0%, #f7d9c8 100%)',
		swatch: 'linear-gradient(160deg, #fdeee1, #f7d9c8)'
	}
];

const KEY = 'chess-theme';
const DEFAULT_ID = 'original';

function initial() {
	if (!browser) return DEFAULT_ID;
	try {
		const saved = sessionStorage.getItem(KEY); // «в рамках сессии»
		if (saved && themes.some((t) => t.id === saved)) return saved;
	} catch {}
	return DEFAULT_ID;
}

export const theme = writable(initial());

if (browser) {
	theme.subscribe((id) => {
		const t = themes.find((x) => x.id === id) ?? themes[0];
		const root = document.documentElement;
		root.style.setProperty('--page-bg', t.bg);
		if (t.text) root.style.setProperty('--page-text', t.text);
		else root.style.removeProperty('--page-text');
		root.dataset.theme = t.id;
		try {
			sessionStorage.setItem(KEY, t.id);
		} catch {}
	});
}
