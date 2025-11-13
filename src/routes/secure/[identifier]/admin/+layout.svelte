<script lang="ts">
	import { onMount } from 'svelte';
	import type { LayoutProps } from './$types';
	import { isTeamMemberAuthorized } from '$lib/remote/team/team-member.remote';

	let { children, params }: LayoutProps = $props();

	let authorized = $state<boolean>(false);

	onMount(async () => {
		authorized = await isTeamMemberAuthorized({
			identifier: params.identifier,
			authorize: 'admin'
		});
	});
</script>

{#if authorized}
	{@render children()}
{/if}
