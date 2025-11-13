<script lang="ts">
	import { Input, useForm } from '$component/form';
	import { CreateTeamFormSchema } from '$lib/schema/team';
	import { toast } from 'svelte-sonner';
	import X from '@lucide/svelte/icons/x';
	import { createTeam, getAuthorizedTeams } from '$lib/remote/team/team.remote';

	export type CreateTeamModalProperties = {
		ref?: HTMLDialogElement;
	};

	let { ref = $bindable() }: CreateTeamModalProperties = $props();

	const form = useForm({
		schema: CreateTeamFormSchema,
		initial: {
			identifier: '',
			name: '',
			employeeID: ''
		},
		remotefunction: createTeam,
		onsuccess: async ({ message }) => {
			toast.success(message);
			await getAuthorizedTeams().refresh();
			form.reset();
			ref?.close();
		}
	});
</script>

<dialog bind:this={ref} class="modal">
	<div class="relative modal-box">
		<X onclick={() => ref?.close()} class="absolute top-4 right-4 cursor-pointer" />
		<h3 class="text-lg font-bold select-none">Create Team</h3>
		<p class="select-none">Create your team and personal team profile</p>
		<form onsubmit={form.onsubmit} class="mt-4 gap-8">
			<div class="flex h-full w-full flex-col">
				<div class="flex w-full flex-col gap-0 sm:flex-row sm:gap-2">
					<Input
						name="identifier"
						label="Identifier"
						placeholder="A102 or WGLEA0"
						class="w-full sm:w-3/10"
						required
					/>
					<Input
						name="name"
						label="Team Name"
						placeholder="NeisanWorks Inventory"
						class="w-full sm:w-7/10"
						required
					/>
				</div>
				<div class="divider h-fit"></div>
				<div class="flex w-full flex-col gap-0 sm:flex-row sm:gap-2">
					<Input
						name="employeeID"
						label="Employee ID"
						placeholder="C10D or 1234567890"
						class="w-full sm:w-3/7"
					/>
					<Input
						name="prefix"
						label="Prefix/Position"
						placeholder="Manager or SPC"
						class="w-full sm:w-4/7"
						required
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
				<button type="submit" class="btn w-2/3 btn-primary">Create Team</button>
			</div>
		</form>
	</div>
</dialog>
