<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { Input, Toggle, useForm } from '$component/form';
	import { register } from '$lib/remote/auth/register.remote';
	import { RegisterFormSchema } from '$lib/schema/auth';
	import { cn } from '$lib/utils/styles';
	import { toast } from 'svelte-sonner';

	let form = useForm({
		schema: RegisterFormSchema,
		initial: {
			last: '',
			first: '',
			middle: '',
			prefermiddle: false,
			email: '',
			phone: '',
			password: '',
			confirmPassword: ''
		},
		remotefunction: register,
		onsuccess: ({ message }) => {
			toast.success(message);
			goto(resolve('/auth'));
		},
		debug: true
	});
</script>

<form onsubmit={form.onsubmit}>
	<div class="join-vertical join w-full">
		<div class="flex flex-col">
			<div
				class={cn('flex min-h-fit flex-col items-start', 'sm:flex-row sm:justify-start sm:gap-2')}
			>
				<Input name="last" label="Last Name" autocomplete="family-name" class="w-full sm:w-4/7" />
				<Input name="first" label="First Name" autocomplete="given-name" class="w-full sm:w-3/7" />
			</div>
			<div class={cn('flex flex-col items-start', 'sm:flex-row sm:justify-start sm:gap-2')}>
				<Input name="middle" label="Middle Name" autocomplete="additional-name" class="w-full" />
				<Toggle
					name="prefermiddle"
					label="Prefer Middle Name"
					class="relative mt-2 toggle-sm sm:top-11 sm:mt-0"
				/>
			</div>
		</div>
		<div class="divider"></div>
		<div class={cn('flex min-h-fit flex-col items-start', 'sm:flex-row sm:justify-start sm:gap-2')}>
			<Input
				name="email"
				type="email"
				autocomplete="email"
				class="w-full sm:w-4/7"
				label="Email Address"
			/>
			<Input
				name="phone"
				type="tel"
				autocomplete="tel"
				class="w-full sm:w-3/7"
				label="Phone Number"
			/>
		</div>
		<div class="divider"></div>
		<div class={cn('flex min-h-fit flex-col items-start', 'sm:flex-row sm:justify-start sm:gap-2')}>
			<Input
				name="password"
				type="password"
				autocomplete="new-password"
				class="w-full"
				label="Password"
			/>
			<Input
				name="confirmPassword"
				type="password"
				autocomplete="new-password"
				class="w-full"
				label="Confirm Password"
			/>
		</div>
	</div>
	<button type="submit" class="btn w-4/5 btn-neutral">Register</button>
</form>
