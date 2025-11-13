<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { MoonIcon, SunIcon } from '@lucide/svelte';
	import { useAppContext } from '$context/app.svelte';
	import { logout } from '$lib/remote/auth/logout.remote';
	import { page } from '$app/state';

	const app = useAppContext();
</script>

<div class="static navbar justify-between bg-base-300 shadow-sm">
	<button onclick={() => goto(resolve('/'))} class="btn btn-ghost">NeisanWorks Inventory</button>
	<div class="flex gap-2">
		{#if page.url.pathname.startsWith('/secure')}
			<button
				onclick={async () => {
					await logout();
					goto(resolve('/'));
				}}
				class="btn btn-sm btn-primary">Logout</button
			>
		{/if}
		<label class="swap swap-rotate">
			<input type="checkbox" checked={app.dark} onchange={() => app.toggledark()} />
			<SunIcon class="swap-off" />
			<MoonIcon class="swap-on" />
		</label>
	</div>
</div>
