<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { Page } from '$component';
	import { useAppContext } from '$context/app.svelte';
	import TeamDescription from '../../../../../route-components/secure/[identifier]/shared/team-description.svelte';
	import TeamInventoryTable from '../../../../../route-components/secure/[identifier]/shared/team-inventory-table.svelte';
	import type { PageProps } from './$types';

	let { params }: PageProps = $props();

	const app = useAppContext();
</script>

<Page class="justify-start">
	<div class="flex w-full items-center justify-start gap-4">
		<button
			onclick={() => goto(app.prevpathname ?? resolve('/secure/teams'))}
			class="btn btn-xs btn-primary"
		>
			Go Back
		</button>
		<TeamDescription identifier={params.identifier} />
	</div>
	<TeamInventoryTable identifier={params.identifier} />
</Page>
