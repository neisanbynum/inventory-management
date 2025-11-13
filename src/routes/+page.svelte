<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { Card, Page } from '$component';
</script>

<Page>
	<Card
		image={{
			src: 'https://www.shipbob.com/wp-content/uploads/2021/08/inventory-records.jpg',
			alt: 'Inventory Management'
		}}
		title="Welcome to NeisanWorks Inventory Solution"
		desc="Our services allow for inventory management, to include stock quantity and location management and issuing."
		class="w-sm sm:w-md md:w-lg"
	>
		<button onclick={() => goto(resolve('/auth/register'))} class="btn w-full btn-secondary">
			Get Started
		</button>
		<button onclick={() => goto(resolve('/auth'))} class="btn w-full btn-primary"> Sign In </button>
	</Card>
</Page>
