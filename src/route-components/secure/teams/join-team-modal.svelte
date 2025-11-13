<script lang="ts">
	import { Input, useForm } from '$component/form';
	import { createTeamAccessRequest } from '$lib/remote/team/team-access-request.remote';
	import { TeamAccessRequestFormSchema } from '$lib/schema/team';
	import { toast } from 'svelte-sonner';
	import X from '@lucide/svelte/icons/x';

	export type JoinTeamModalProperties = {
		ref?: HTMLDialogElement;
	};

	let { ref = $bindable() }: JoinTeamModalProperties = $props();

	const form = useForm({
		schema: TeamAccessRequestFormSchema,
		initial: { identifier: '' },
		remotefunction: createTeamAccessRequest,
		onsuccess: ({ message }) => {
			toast.success(message);
			form.reset();
			ref?.close();
		}
	});
</script>

<dialog bind:this={ref} class="modal">
	<div class="relative modal-box">
		<X onclick={() => ref?.close()} class="absolute top-4 right-4 cursor-pointer" />
		<h3 class="text-lg font-bold select-none">Join Team</h3>
		<p class="select-none">
			Enter the identifier for your team and create team profile to request access
		</p>
		<form onsubmit={form.onsubmit} class="gap-8 pt-4">
			<div class="flex h-full w-full flex-col">
				<Input
					name="identifier"
					label="Identifier"
					placeholder="A102 or WGLEA0"
					class="w-full"
					required
				/>
				<div class="divider h-fit"></div>
				<div class="flex w-full flex-col gap-0 sm:flex-row sm:gap-2">
					<Input
						name="employeeID"
						label="Employee ID"
						placeholder="C10D or 1234567890"
						class="w-full sm:w-3/7"
						required={false}
					/>
					<Input
						name="prefix"
						label="Prefix/Position"
						placeholder="Manager or SPC"
						class="w-full sm:w-4/7"
						required={false}
					/>
				</div>
			</div>
			<div class="flex w-full gap-2">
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
				<button type="submit" class="btn w-2/3 btn-primary">Join Team</button>
			</div>
		</form>
	</div>
</dialog>
