<script lang="ts" module>
	import type { RemoteQuery, RemoteQueryFunction } from '@sveltejs/kit';
	import type { HTMLProperties, Prettier } from '$lib/utils/types';
	import type { Component, Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	export type TableColumnParameters<Data extends object> = {
		key: keyof Data;
		label: string;
		align?: HTMLProperties<'th'>['align'];
		class?: ClassValue;
		columnclass?: ClassValue;
		// eslint-disable-next-line @typescript-eslint/no-empty-object-type
		render?: Component<Data, {}, ''>;
	};

	export function useTableData<Data extends object>(
		source: Array<Data> | (() => RemoteQuery<Array<Data>>),
		...columns: Array<TableColumnParameters<Data>>
	): { data: Array<Data>; columns: Array<TableColumnParameters<Data>> } {
		if (Array.isArray(source)) return { data: source, columns };

		const data = source().current ?? [];
		return { data, columns };
	}

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	type UseTableColumnDataType<Data extends object | RemoteQueryFunction<any, Array<any>>> =
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		Data extends RemoteQueryFunction<any, Array<infer U>> ? U : Data;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	export function useTableColumns<Data extends object | RemoteQueryFunction<any, Array<any>>>(
		_: Data,
		...columns: Array<TableColumnParameters<UseTableColumnDataType<Data>>>
	): Array<TableColumnParameters<UseTableColumnDataType<Data>>> {
		return columns;
	}

	export type TableProperties<Data extends Record<string, unknown>> = Prettier<
		Omit<HTMLProperties<'table'>, 'children'> & {
			data: Array<Data>;
			columns: Array<TableColumnParameters<Data>>;
			action?: Snippet<[{ data: Data }]>;
		}
	>;
</script>

<script lang="ts" generics="Data extends Record<string, unknown>">
	import { ClassName } from '$lib/utils/classname.svelte';
	import { cn } from '$lib/utils/styles';

	let { data, columns, class: rawclass, action, ...rest }: TableProperties<Data> = $props();

	let classname = $derived(
		new ClassName(cn(rawclass, 'table-pin-cols'), ['dimension', 'position'])
	);
</script>

<div
	class={cn(
		'rounded-box border border-base-content/5 bg-base-100',
		classname.get('dimension', 'position'),
		'@container relative overflow-y-auto p-0'
	)}
>
	<table {...rest} class={cn(classname.value, 'table h-fit w-full')}>
		<thead>
			<tr class="sticky top-0 bg-base-300">
				{#each columns as column (column.key)}
					<th class={cn('bg-base-300 px-2', column.columnclass)} align="left">{column.label}</th>
				{/each}
				{#if action}
					<th align="center" class="bg-base-300">Action</th>
				{/if}
			</tr>
		</thead>
		<tbody>
			{#if data.length < 1}
				<tr>
					<td align="center" colspan={columns.length + (action ? 1 : 0)}> No Table Data </td>
				</tr>
			{:else}
				{#each data as row, index (index)}
					<tr class="max-w-full">
						{#each columns as column, index (index)}
							<td class={cn('px-2 text-nowrap', column.class)} align={column.align}>
								{#if column.render}
									{@const Rendered = column.render}
									<Rendered {...row} />
								{:else}
									{row[column.key]}
								{/if}
							</td>
						{/each}
						{#if action}
							<td class="min-w-fit" align="center">
								{@render action({ data: row })}
							</td>
						{/if}
					</tr>
				{/each}
			{/if}
		</tbody>
	</table>
</div>
