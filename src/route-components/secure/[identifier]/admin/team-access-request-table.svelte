<script lang="ts">
	import { Table } from '$component';
	import { getTeamAccessRequestsTableData } from '$lib/remote/team/tables/team-access-request.remote';
	import { makeTeamAccessRequestDecision } from '$lib/remote/team/team-access-request.remote';

	export type TeamAccessRequestTableProperties = {
		identifier: string;
	};

	let { identifier }: TeamAccessRequestTableProperties = $props();
</script>

{#await getTeamAccessRequestsTableData({ identifier, json: true }) then data}
	<Table
		{data}
		columns={[
			{ key: 'employeeID', label: 'Employee ID', class: 'w-fit' },
			{ key: 'last', label: 'Last Name', class: 'w-fit' },
			{ key: 'first', label: 'First Name', class: 'w-full md:w-fit' },
			{
				key: 'email',
				label: 'Email Address',
				class: 'w-full @max-2xl:hidden',
				columnclass: '@max-2xl:hidden'
			},
			{
				key: 'phone',
				label: 'Phone Number',
				class: 'w-fit max-lg:hidden',
				columnclass: 'max-lg:hidden'
			}
		]}
		class="h-full w-full xl:w-2/3 only:xl:w-full"
	>
		{#snippet action({ data })}
			<div class="flex h-fit w-fit gap-2">
				<button
					onclick={async () => {
						await makeTeamAccessRequestDecision({
							requestID: data.id,
							approved: true
						}).updates(getTeamAccessRequestsTableData({ identifier, json: true }));
					}}
					class="btn btn-sm btn-primary"
				>
					Approve
				</button>
				<button
					onclick={async () => {
						await makeTeamAccessRequestDecision({
							requestID: data.id,
							approved: false
						}).updates(getTeamAccessRequestsTableData({ identifier, json: true }));
					}}
					class="btn btn-sm btn-error"
				>
					Deny
				</button>
			</div>
		{/snippet}
	</Table>
{/await}
