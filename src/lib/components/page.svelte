<script lang="ts" module>
	import { cn } from '$lib/utils/styles';
	import type { HTMLProperties } from '$lib/utils/types';

	export type PageProperties = HTMLProperties<'div'>;
</script>

<script lang="ts">
	let { class: classname, children, ...rest }: PageProperties = $props();
</script>

<div
	{...rest}
	class={cn(
		'h-fit min-h-full items-center justify-center gap-4 overflow-x-hidden overflow-y-auto p-4',
		classname,
		'flex h-full w-full flex-col'
	)}
>
	{@render children?.()}
</div>
