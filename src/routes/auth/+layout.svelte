<script lang="ts">
	import { page } from '$app/state';
	import { Card, Page } from '$component';
	import { Link } from '$component/typography';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	let register = $derived(page.url.pathname === '/auth/register');
</script>

<Page>
	<Card
		title={register ? 'Registration' : 'Authentication'}
		desc={register
			? 'Create an account to access NeisanWorks Inventory Solution'
			: "Sign into your account to access your team's inventory"}
		class="md:w-lg lg:w-lg"
	>
		{@render children()}
		{#snippet footer()}
			<div class="flex gap-1">
				<p class="max-w-fit select-none">
					{register ? 'Already have an account?' : 'Need to create an account?'}
				</p>
				<Link
					label={register ? 'Sign In' : 'Register'}
					goto={register ? '/auth' : '/auth/register'}
					class="font-semibold"
				/>
			</div>
		{/snippet}
	</Card>
</Page>
