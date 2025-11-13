<script lang="ts">
	import { Page } from '$component';
	import { onMount } from 'svelte';
	import { getAuthorizedTeams } from '$lib/remote/team/team.remote';
	import AuthorizedTeamsTable from '../../../route-components/secure/teams/authorized-teams-table.svelte';
	import JoinTeamModal from '../../../route-components/secure/teams/join-team-modal.svelte';
	import CreateTeamModal from '../../../route-components/secure/teams/create-team-modal.svelte';

	let JoinTeamModalRef = $state<HTMLDialogElement>();
	let CreateTeamModalRef = $state<HTMLDialogElement>();

	onMount(async () => await getAuthorizedTeams().refresh());
</script>

<Page class="justify-start">
	<div class="relative flex h-fit w-full items-center justify-center">
		<div class="absolute left-0 flex h-fit w-fit gap-2">
			<button onclick={() => JoinTeamModalRef?.showModal()} class="btn btn-xs btn-primary">
				Join Team
			</button>
			<button onclick={() => CreateTeamModalRef?.showModal()} class="btn btn-xs btn-secondary">
				Create Team
			</button>
		</div>
		<h3 class="font-bold">Teams</h3>
		<div class="absolute right-0 flex h-fit w-fit gap-2">
			<button
				onclick={async () => await getAuthorizedTeams().refresh()}
				class="btn btn-xs btn-primary"
			>
				Refresh
			</button>
		</div>
	</div>
	<AuthorizedTeamsTable />
</Page>

<JoinTeamModal bind:ref={JoinTeamModalRef} />
<CreateTeamModal bind:ref={CreateTeamModalRef} />
