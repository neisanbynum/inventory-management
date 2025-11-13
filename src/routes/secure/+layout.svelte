<script lang="ts">
	import { onMount } from 'svelte';
	import type { LayoutProps } from './$types';
	import { getSessionUser } from '$lib/remote/auth/session.remote';
	import { logout } from '$lib/remote/auth/logout.remote';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	let { children }: LayoutProps = $props();

	let authenticated = $state<boolean>(false);

	onMount(async () => {
		if (await getSessionUser() !== undefined) {
			authenticated = true;
		} else {
			console.log('Not Authenticated');
			await logout();
			goto(resolve('/'));
		}
	});
</script>

{#if authenticated}
	{@render children()}
{/if}
