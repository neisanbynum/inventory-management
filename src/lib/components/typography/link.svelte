<script lang="ts" module>
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { cn } from '$lib/utils/styles';
	import type { HTMLProperties, Prettier } from '$lib/utils/types';
	import type { MouseEventHandler } from 'svelte/elements';

	export type LinkProperties = Prettier<
		HTMLProperties<'button'> & {
			label: string;
			goto?: ReturnType<typeof resolve>;
		}
	>;
</script>

<script lang="ts">
	let { class: classname, onclick, goto: route, label, ...rest }: LinkProperties = $props();

	const handleclick: MouseEventHandler<HTMLButtonElement> = (e) => {
		if (onclick) {
			onclick(e);
		} else if (route) {
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			goto(resolve(route as any));
		}
	};
</script>

<button {...rest} class={cn('max-w-fit link link-hover', classname)} onclick={handleclick}>
	{label}
</button>
