<script lang="ts" module>
	import { useFormContext, type FormManager } from '../utils/useForm.svelte';
	import type { HTMLProperties, Prettier } from '$lib/utils/types';
	import type { Snippet } from 'svelte';
	import z from 'zod/v4';
	import { cn } from '$lib/utils/styles';
	import { EyeClosedIcon, EyeIcon } from '@lucide/svelte';
	import { ClassName } from '$lib/utils/classname.svelte';

	export type InputProperties<Schema extends z.ZodObject, Response> = Prettier<
		Omit<HTMLProperties<'input'>, 'children' | 'type' | 'files' | 'name' | 'value'> & {
			formkey?: string;
			name: string;
			type?: Exclude<HTMLProperties<'input'>['type'], 'file'>;
			label?: string;
			child?: Snippet<[{ form: FormManager<Schema, Response> }]>;
			desc?: string;
		}
	>;
</script>

<script lang="ts" generics="Schema extends z.ZodObject, Response">
	let {
		formkey,
		label,
		name,
		class: rawclass,
		child,
		desc,
		required = true,
		type: initialtype = 'text',
		...rest
	}: InputProperties<Schema, Response> = $props();
	let id = $props.id();

	const form = useFormContext<Schema, Response>(formkey);

	const classname = $derived(
		new ClassName(cn(rawclass, 'input', form.errors.has(name) && 'input-error'), [
			'dimension',
			'position'
		])
	);

	let type = $state(initialtype);
	const togglepassword = () => {
		if (initialtype === 'password') {
			type = type === 'password' ? 'text' : 'password';
		}
	};
</script>

<fieldset class={cn('fieldset', classname.get('dimension', 'position'))}>
	<legend class={cn('fieldset-legend', form.errors.has(name) && 'text-error')} id={`${id}-label`}
		>{label}</legend
	>
	{#if child}
		{@render child({ form })}
	{:else}
		<label class={cn(classname.value, 'w-full rounded-md')}>
			<input
				{...rest}
				{name}
				{type}
				{required}
				class={cn('flex h-full w-full')}
				aria-required={required}
				aria-labelledby={`${id}-label`}
				value={form.get(name)}
				onfocus={() => form.onfocus(name)}
				oninput={(e) => form.oninput(name, e.currentTarget.value)}
				onblur={() => form.onblur(name)}
				aria-invalid={form.errors.has(name)}
			/>
			{#if initialtype === 'password'}
				<label class="swap absolute top-1/2 right-3 -translate-y-1/2">
					<input
						tabindex="-1"
						type="checkbox"
						oninput={togglepassword}
						value={type === 'password'}
					/>
					<EyeIcon class="swap-on" />
					<EyeClosedIcon class="swap-off" />
				</label>
			{/if}
		</label>
	{/if}
	{#if desc}
		<p class="label">{desc}</p>
	{/if}
	<div hidden={!form.errors.has(name)} class="text-error">{form.errors.get(name)}</div>
</fieldset>
