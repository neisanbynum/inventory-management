<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { Table } from '$component';
	import { getTeamInventory } from '$lib/remote/inventory/getTeamInventory.remote';
	import type { QueryReturn } from '$lib/utils/types';
	import AddInventoryItemModal from '../manage/add-inventory-item-modal.svelte';
	import X from '@lucide/svelte/icons/x';

	export type InventoryTableProperties = {
		identifier: string;
	};

	let { identifier }: InventoryTableProperties = $props();

	const pathname = page.url.pathname;

	let AddItemModal = $state<HTMLDialogElement>();

	let search = $state<string>();
	const searchable: Array<keyof QueryReturn<typeof getTeamInventory>[number]> = [
		'description',
		'itemNumber',
		'name',
		'partNumber'
	];
	let sort = $state<keyof QueryReturn<typeof getTeamInventory>[number]>();

	let viewed = $state<QueryReturn<typeof getTeamInventory>[number]>();
	let ViewItemModal = $state<HTMLDialogElement>();
</script>

{#await getTeamInventory(identifier) then items}
	{@const data = items
		.filter((item) => {
			if (!search) return true;
			return Object.entries(item).some(([key, value]) => {
				if (!searchable.includes(key as keyof typeof item) || !search || !value) return false;
				return value.toString().toLowerCase().includes(search.toLowerCase());
			});
		})
		.sort((a, b) => {
			if (!sort) return a.id - b.id;

			return (a[sort] ?? '')
				.toString()
				.toLowerCase()
				.localeCompare((b[sort] ?? '').toString().toLowerCase());
		})}
	<div class="flex h-full w-full flex-col gap-4">
		<div class="flex items-end justify-between">
			<div class="flex gap-2">
				{#if pathname.includes('admin') || pathname.includes('manage')}
					<button onclick={() => AddItemModal?.showModal()} class="btn btn-xs btn-primary">
						Add Item
					</button>
				{/if}
				{#if !pathname.includes('/view/') && !pathname.includes('/inventory')}
					<button
						onclick={() => goto(resolve(pathname.replace('dashboard', 'inventory')))}
						class="btn btn-xs btn-secondary"
					>
						Expand
					</button>
				{/if}
			</div>
			<label class="input w-48">
				<input type="text" bind:value={search} placeholder="Search" />
			</label>
		</div>
		<Table
			{data}
			columns={[
				{ key: 'itemNumber', label: 'Item Number', class: 'w-fit' },
				{
					key: 'partNumber',
					label: 'Part Number',
					class: 'w-fit max-sm:hidden',
					columnclass: 'max-sm:hidden'
				},
				{ key: 'name', label: 'Name', class: 'w-fit max-md:w-full' },
				{
					key: 'description',
					label: 'Description',
					class: 'max-lg:hidden w-1/2',
					columnclass: 'max-lg:hidden'
				},
				{
					key: 'location',
					label: 'Location',
					class: 'w-full max-md:hidden lg:w-1/2',
					columnclass: 'max-md:hidden'
				},
				{ key: 'onhand', label: 'O/H', class: 'w-fit' }
			]}
			class="h-full w-full overflow-x-auto"
		>
			{#snippet action({ data })}
				<button
					onclick={() => {
						viewed = data;
						ViewItemModal?.showModal();
					}}
					class="btn text-nowrap btn-ghost btn-xs"
				>
					View
				</button>
			{/snippet}
		</Table>
	</div>
{/await}

<AddInventoryItemModal bind:ref={AddItemModal} {identifier} />

<dialog bind:this={ViewItemModal} class="modal">
	{#if viewed}
		<div class="relative modal-box">
			<X
				onclick={() => {
					ViewItemModal?.close();
					viewed = undefined;
				}}
				class="absolute top-4 right-4 cursor-pointer"
			/>
			<h3 class="text-lg font-bold select-none">View Item</h3>
			<!-- <p class="select-none">Add an item to your team's inventory</p> -->
			<div class="flex flex-col items-start justify-center gap-2 pt-4 **:text-sm">
				<div class="flex gap-1">
					<h5 class="font-semibold">Item Number:</h5>
					<p>{viewed.itemNumber}</p>
				</div>
				<div class="flex gap-1">
					<h5 class="font-semibold">Item Name:</h5>
					<p>{viewed.name}</p>
				</div>
				<div class="flex gap-1">
					<h5 class="font-semibold">Item Description:</h5>
					<p>{viewed.description}</p>
				</div>
				<div class="flex gap-1">
					<h5 class="font-semibold">Part Number:</h5>
					<p>{viewed.partNumber}</p>
				</div>
				<div class="flex gap-1">
					<h5 class="font-semibold">Location:</h5>
					<p>{viewed.location}</p>
				</div>
				<div class="flex gap-1">
					<h5 class="font-semibold">On Hand:</h5>
					<p>{viewed.onhand}</p>
				</div>
				<div class="flex gap-1">
					<h5 class="font-semibold">Allowable Quantity:</h5>
					<p>{viewed.allowableQuantity}</p>
				</div>
				<div class="flex gap-1">
					<h5 class="font-semibold">Price:</h5>
					<p>{viewed.price}</p>
				</div>
			</div>
		</div>
	{/if}
</dialog>
