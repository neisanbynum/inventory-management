/* eslint-disable @typescript-eslint/no-explicit-any */
import type { SvelteHTMLElements } from 'svelte/elements';
import type { RemoteQuery, RemoteQueryFunction } from '@sveltejs/kit';
import type { resolve } from '$app/paths';

export type Prettier<T extends object> = { [K in keyof T]: T[K] } & {};
export type HTMLProperties<T extends keyof SvelteHTMLElements> = Prettier<SvelteHTMLElements[T]>;
export type ColorVariant = 'info' | 'success' | 'warning' | 'error';
export type ReturnType<T> = T extends () => infer S
	? S
	: T extends RemoteQueryFunction<any, infer S>
		? S extends RemoteQuery<infer U>
			? U
			: never
		: never;

export type QueryReturn<T> =
	T extends RemoteQueryFunction<any, infer U> ? U : T extends RemoteQuery<infer V> ? V : never;

export type ResolvedRoute = ReturnType<typeof resolve>;
