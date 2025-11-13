<script lang="ts" module>
	import { ClassName } from '$lib/utils/classname.svelte';
	import { cn } from '$lib/utils/styles';
	import type { HTMLProperties, Prettier } from '$lib/utils/types';
	import { useFormContext } from '../utils/useForm.svelte';
	import { onDestroy, onMount } from 'svelte';

	export type ToggleProperties = Prettier<
		Omit<HTMLProperties<'input'>, 'checked' | 'type'> & {
			formkey?: string;
			label?: string;
			name: string;
		}
	>;
</script>

<script lang="ts">
	let { formkey, label, name, class: rawclass, ...rest }: ToggleProperties = $props();

	const classname = $derived(
		new ClassName(cn('w-fit', rawclass, 'toggle'), ['position', 'dimension', 'spacing'])
	);

	const form = useFormContext(formkey);

	let node = $state<HTMLInputElement>();
	const controller = new AbortController();
	const signal = controller.signal;
	onMount(() => {
		if (!node) return;

		form.oninput(name, node.checked);
		form.validate(name);

		node.addEventListener('focus', () => form.onfocus(name), { signal });
		node.addEventListener('input', () => form.oninput(name, node!.checked), { signal });
		node.addEventListener('blur', () => form.onblur(name), { signal });
	});
	onDestroy(() => controller.abort());
</script>

<label class={cn('label', classname.get('dimension', 'position', 'spacing'))}>
	<input
		{...rest}
		bind:this={node}
		type="checkbox"
		value={form.values.get(name)}
		class={cn(classname.value)}
	/>
	{label}
</label>
