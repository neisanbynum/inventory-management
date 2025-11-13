<script lang="ts">
	import { Table } from '$component';
	import { getTeamMembersTableData } from '$lib/remote/team/tables/team-member.remote';
	import type { QueryReturn } from '$lib/utils/types';
	import X from '@lucide/svelte/icons/x';

	export type TeamMemberTableProperties = {
		identifier: string;
	};

	let { identifier }: TeamMemberTableProperties = $props();

	let MemberModal = $state<HTMLDialogElement>();
	let member = $state<QueryReturn<typeof getTeamMembersTableData>[number] | undefined>();
</script>

{#await getTeamMembersTableData({ identifier, json: true }) then data}
	<Table
		{data}
		columns={[
			{ key: 'employeeID', label: 'Employee ID', class: 'w-fit' },
			{ key: 'last', label: 'Last Name', class: 'w-fit' },
			{ key: 'first', label: 'First Name', class: 'w-full' },
			{
				key: 'permission',
				label: 'Authorized',
				class: 'w-fit @max-lg:hidden',
				columnclass: '@max-lg:hidden'
			}
		]}
		class="h-full w-full xl:w-1/3 only:xl:w-full"
	>
		{#snippet action({ data })}
			<button
				onclick={() => {
					member = data;
					MemberModal?.showModal();
				}}
				class="btn w-full btn-ghost btn-sm"
			>
				View
			</button>
		{/snippet}
	</Table>
{/await}

<dialog bind:this={MemberModal} class="modal">
	{#if member}
		<div class="relative modal-box min-w-fit">
			<X
				onclick={() => {
					MemberModal?.close();
					member = undefined;
				}}
				class="absolute top-4 right-4 cursor-pointer"
			/>
			<h3 class="text-lg font-bold select-none">Team Member</h3>
			<p class="select-none">
				{`${member.prefermiddle && member.middle ? member.middle : member.first} ${member.last}`}
			</p>
			<div class="flex flex-col items-start justify-center gap-2 pt-4 **:text-sm">
				<div class="divider m-0">Personal Information</div>
				<div class="flex gap-1">
					<h5 class="font-semibold">First Name:</h5>
					<p>{member.first}</p>
				</div>
				<div class="flex gap-1">
					<h5 class="font-semibold">Middle Name:</h5>
					<p>{member.middle}</p>
				</div>
				<div class="flex gap-1">
					<h5 class="font-semibold">Last Name:</h5>
					<p>{member.last}</p>
				</div>
				<div class="divider m-0">Business Information</div>
				<div class="flex gap-1">
					<h5 class="font-semibold">Employee ID:</h5>
					<p>{member.employeeID}</p>
				</div>
				<div class="flex gap-1">
					<h5 class="font-semibold">Prefix:</h5>
					<p>{member.prefix}</p>
				</div>
				<div class="flex gap-1">
					<h5 class="font-semibold">Authorization:</h5>
					<p>{member.permission}</p>
				</div>
				<div class="divider m-0">Contact Information</div>
				<div class="flex gap-1">
					<h5 class="font-semibold">Email Address:</h5>
					<p>{member.email}</p>
				</div>
				<div class="flex gap-1">
					<h5 class="font-semibold">Phone Number:</h5>
					<p>{member.phone}</p>
				</div>
			</div>
		</div>
	{/if}
</dialog>
