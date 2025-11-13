<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { Table } from '$component';
	import { getAuthorizedTeams } from '$lib/remote/team/team.remote';
</script>

{#await getAuthorizedTeams() then data}
	<Table
		{data}
		columns={[
			{ key: 'identifier', label: 'Identifier', class: 'w-fit' },
			{ key: 'name', label: 'Team', class: 'w-full' }
		]}
		class="h-fit max-h-full w-full"
	>
		{#snippet action({ data })}
			<button
				onclick={() => {
					goto(
						resolve(`/secure/[identifier]/${data.permission}/dashboard`, {
							identifier: data.identifier
						})
					);
				}}
				class="btn w-full btn-ghost btn-sm"
			>
				View
			</button>
		{/snippet}
	</Table>
{/await}
