import { browser } from '$app/environment';
import type { resolve } from '$app/paths';
import { getContext, setContext } from 'svelte';

const LOCAL_THEME_KEY = 'neisanworks.theme' as const;
type Theme = 'light' | 'dark';

class AppContext {
	#dark = $state<boolean>(true);
	prevpathname?: ReturnType<typeof resolve>;

	constructor() {
		if (browser) {
			const saved = localStorage.getItem(LOCAL_THEME_KEY) === 'dark';
			const dark = saved ?? window.matchMedia('(prefers-color-scheme: dark)').matches;
			this.theme = dark ? 'dark' : 'light';
		}
	}

	get dark(): boolean {
		return this.#dark;
	}

	set theme(theme: Theme) {
		this.#dark = theme === 'dark';
		if (browser) {
			localStorage.setItem(LOCAL_THEME_KEY, theme);
			window.document.documentElement.removeAttribute('data-theme');
			window.document.documentElement.setAttribute('data-theme', theme);
		}
	}

	toggledark(): void {
		this.theme = this.dark ? 'light' : 'dark';
	}
}

const AppContextKey = Symbol('AppContextKey');

export function setAppContext(): AppContext {
	return setContext(AppContextKey, new AppContext());
}

export function useAppContext(): AppContext {
	return getContext<AppContext>(AppContextKey);
}
