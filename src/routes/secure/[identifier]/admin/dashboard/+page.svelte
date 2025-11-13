<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { Page } from '$component';
	import TeamAccessRequestTable from '../../../../../route-components/secure/[identifier]/admin/team-access-request-table.svelte';
	import TeamDescription from '../../../../../route-components/secure/[identifier]/shared/team-description.svelte';
	import TeamInventoryTable from '../../../../../route-components/secure/[identifier]/shared/team-inventory-table.svelte';
	import TeamMemberTable from '../../../../../route-components/secure/[identifier]/shared/team-member-table.svelte';
	import type { PageProps } from './$types';

	let { params }: PageProps = $props();
</script>

<Page class="justify-start">
	<div class="flex w-full items-center justify-start gap-4">
		<button onclick={() => goto(resolve('/secure/teams'))} class="btn btn-xs btn-primary">
			View Teams
		</button>
		<TeamDescription identifier={params.identifier} />
	</div>
	<div class="flex h-1/2 w-full flex-col gap-4 empty:hidden xl:h-1/3 xl:flex-row">
		<TeamMemberTable identifier={params.identifier} />
		<TeamAccessRequestTable identifier={params.identifier} />
	</div>
	<TeamInventoryTable identifier={params.identifier} />
</Page>
