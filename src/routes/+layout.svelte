<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import Topbar from '../route-components/topbar.svelte';
	import { setAppContext } from '$context/app.svelte';
	import { Toaster } from 'svelte-sonner';
	import { onNavigate } from '$app/navigation';

	let { children }: LayoutProps = $props();

	const app = setAppContext();

	onNavigate((navigation) => {
		app.prevpathname = navigation.from?.url.pathname;
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Toaster richColors position="top-right" />
<div class="flex h-screen w-screen flex-col items-center justify-start overflow-hidden">
	<Topbar />
	<div
		class="grid h-full w-full grid-cols-[100%] grid-rows-[100%] items-center justify-center overflow-x-hidden overflow-y-auto"
	>
		{@render children()}
	</div>
</div>
