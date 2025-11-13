<script lang="ts">
	import { getTeam } from '$lib/remote/team/team.remote';

	export type TeamDescriptionProperties = {
		identifier: string;
	};

	let { identifier }: TeamDescriptionProperties = $props();
</script>

{#await getTeam({ identifier, json: true })}
	<div class="h-10 w-full skeleton"></div>
{:then data}
	<div
		class="flex w-fit flex-col items-start justify-center gap-0 sm:flex-row sm:items-center sm:justify-start sm:gap-4"
	>
		<div class="flex items-center gap-1">
			<p class="text-sm font-bold">Identifier:</p>
			<p class="text-sm">{data.identifier}</p>
		</div>
		<div class="flex items-center gap-1">
			<p class="text-sm font-bold">Name:</p>
			<p class="text-sm">{data.name}</p>
		</div>
	</div>
{/await}
