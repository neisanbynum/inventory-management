<script lang="ts">
	import { useForm, Input } from '$component/form';
	import { addInventoryItem } from '$lib/remote/inventory/addInventoryItem.remote';
	import { getTeamInventory } from '$lib/remote/inventory/getTeamInventory.remote';
	import { AddInventoryItemSchema } from '$lib/schema/inventory';
	import X from '@lucide/svelte/icons/x';
	import { toast } from 'svelte-sonner';

	export type AddInventoryItemModalProperties = {
		identifier: string;
		ref?: HTMLDialogElement;
	};

	let { identifier, ref = $bindable() }: AddInventoryItemModalProperties = $props();

	const form = useForm({
		schema: AddInventoryItemSchema,
		initial: {
			identifier,
			itemNumber: '',
			name: '',
			location: ''
		},
		remotefunction: addInventoryItem,
		onsuccess: async ({ message }) => {
			toast.success(message);
			form.reset();
			ref?.close();
			await getTeamInventory(identifier).refresh();
		}
	});
</script>

<dialog bind:this={ref} class="modal">
	<div class="relative modal-box">
		<X onclick={() => ref?.close()} class="absolute top-4 right-4 cursor-pointer" />
		<h3 class="text-lg font-bold select-none">Add Item</h3>
		<p class="select-none">Add an item to your team's inventory</p>
		<form onsubmit={form.onsubmit} class="mt-4 gap-8">
			<div class="flex h-full w-full flex-col">
				<div class="flex w-full flex-col items-start gap-0 sm:flex-row sm:gap-2">
					<Input
						name="name"
						label="Item Name*"
						placeholder="Washer,Flat"
						class="w-full sm:w-2/5"
						required
					/>
					<Input
						name="description"
						label="Item Description"
						placeholder="Flat Washer, Diameter ..."
						class="w-full sm:w-3/5"
						required={false}
					/>
				</div>
				<div class="flex w-full flex-col items-start gap-0 sm:flex-row sm:gap-2">
					<Input
						name="itemNumber"
						label="Item Number*"
						placeholder="5310001670808"
						class="w-full"
					/>
					<Input
						name="partNumber"
						label="Part Number"
						placeholder="NAS1149C1063R"
						class="w-full"
						required={false}
					/>
				</div>
				<Input
					name="location"
					label="Location*"
					placeholder="VINMAR 01, Drawer 4, Slot B05"
					class="w-full"
					required
				/>
				<div class="flex w-full items-start gap-2">
					<Input
						name="allowableQuatity"
						label="Allowable Qty"
						placeholder="3"
						class="w-1/3"
						required={false}
					/>
					<Input name="onhand" label="On Hand" placeholder="999" class="w-1/3" required={false} />
					<Input
						name="price"
						label="Item Price"
						placeholder="15.99"
						class="w-1/3"
						required={false}
					/>
				</div>
			</div>
			<div class="flex w-full max-w-md gap-2">
				<button
					type="reset"
					onclick={() => {
						form.reset();
						ref?.close();
					}}
					class="btn w-1/3 btn-secondary"
				>
					Cancel
				</button>
				<button type="submit" class="btn w-2/3 btn-primary">Add Item</button>
			</div>
		</form>
	</div>
</dialog>
