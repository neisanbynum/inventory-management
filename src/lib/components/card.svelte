<script lang="ts" module>
	import { cn } from '$lib/utils/styles';
	import type { HTMLProperties, Prettier } from '$lib/utils/types';
	import type { Snippet } from 'svelte';

	export type CardProperties = Prettier<
		Omit<HTMLProperties<'div'>, 'title'> & {
			image?: { src: string; alt: string; full?: boolean };
			title?: string | Snippet;
			desc?: string | Snippet;
			head?: Snippet;
			body?: Snippet;
			footer?: string | Snippet;
		}
	>;
</script>

<script lang="ts">
	let {
		image,
		title,
		desc,
		head,
		body,
		footer,
		children,
		class: classname,
		...rest
	}: CardProperties = $props();
</script>

<div
	{...rest}
	class={cn(
		'card h-fit w-md bg-base-200 shadow-sm hover:shadow-lg',
		image && image.full && 'image-full',
		classname
	)}
>
	{#if image}
		<figure>
			<img src={image.src} alt={image.alt} />
		</figure>
	{/if}
	<div class="card-body">
		{#if head}
			{@render head()}
		{:else}
			{#if typeof title === 'string'}
				<h2 class="card-title">{title}</h2>
			{:else}
				{@render title?.()}
			{/if}
			{#if typeof desc === 'string'}
				<p>{desc}</p>
			{:else}
				{@render desc?.()}
			{/if}
		{/if}
		{#if body}
			{@render body()}
		{:else}
			<div class="flex h-fit w-full flex-col items-center justify-center gap-4 p-4">
				{@render children?.()}
			</div>
		{/if}
		<div class="justity-start card-actions">
			{#if typeof footer === 'string'}
				<p class="max-w-fit">{footer}</p>
			{:else}
				{@render footer?.()}
			{/if}
		</div>
	</div>
</div>
