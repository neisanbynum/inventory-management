<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { Input, useForm } from '$component/form';
	import { Link } from '$component/typography';
	import { login } from '$lib/remote/auth/login.remote';
	import { LoginFormSchema } from '$lib/schema/auth';
	import { toast } from 'svelte-sonner';

	let form = useForm({
		schema: LoginFormSchema,
		initial: {
			email: '',
			password: ''
		},
		remotefunction: login,
		onsuccess: ({ message }) => {
			toast.success(message);
			goto(resolve('/secure/teams'));
		},
		debug: true
	});
</script>

<form onsubmit={form.onsubmit}>
	<div class="join-vertical join w-full">
		<Input name="email" type="email" class="w-full min-w-10" label="Email Address" />
		<Input name="password" type="password" class="w-full" label="Password" />
		<div class="join gap-1">
			<p class="max-w-fit select-none">Forgot your password?</p>
			<Link label="Reset" class="font-semibold" />
		</div>
	</div>
	<button type="submit" class="btn w-4/5 btn-primary">Sign In</button>
</form>
