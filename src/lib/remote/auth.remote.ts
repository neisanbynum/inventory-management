import { command, getRequestEvent, query } from '$app/server';
import { PASSWORD_PEPPER } from '$env/static/private';
import { IDSchema } from '$lib/schema/$common';
import { LoginFormSchema, RegisterFormSchema } from '$lib/schema/auth';
import { Profiles, Sessions, Users } from '$lib/server/neisandb';
import { Status } from '$lib/utils/endpoint-status';
import { error } from '@sveltejs/kit';
import { hash } from 'bcrypt';

const PROD: boolean = import.meta.env.PROD;

export const register = command(RegisterFormSchema, async (data) => {
	const existing =
		Users.findOne(({ doc }) => doc.email === data.email) ??
		Profiles.findOne(({ doc }) => doc.email === data.email || doc.phone === data.phone);
	if (existing) {
		error(Status.CONFLICT, 'Email Address/Phone Number Associated with Existing User');
	}

	const createUser = Users.create({
		email: data.email,
		password: await hash(data.password + PASSWORD_PEPPER, 10)
	});
	if (!createUser.success) {
		if (!PROD) console.log(createUser.errors);
		error(Status.INTERNAL_SERVER_ERROR, 'Failed to Create User');
	}

	const createProfile = Profiles.create({
		last: data.last,
		first: data.first,
		middle: data.middle,
		prefermiddle: data.prefermiddle,
		email: data.email,
		phone: data.phone
	});
	if (!createProfile.success) {
		if (!PROD) console.log(createProfile.errors);
		Users.delete(createUser.data);
		error(Status.INTERNAL_SERVER_ERROR, 'Failed to Create Profile');
	}

	return { message: 'Account Created Successfully!' };
});

export const login = command(LoginFormSchema, async (data) => {
	const user = Users.findOne({ email: data.email });
	if (!user) {
		error(Status.UNAUTHORIZED, 'Invalid Email Address/Password');
	}

	const authenticated = await user.authenticate(data.password);
	if (!authenticated) {
		user.attempts++;
		const save = Users.save(user);
		if (!save.success) {
			if (!PROD) console.log(save.errors);
			error(Status.INTERNAL_SERVER_ERROR, 'Failed to Authenticate User');
		}

		if (user.locked) {
			error(
				Status.LOCKED,
				'Authentication Attempts Exceeded; Contact a Team Admin to Unlock Account'
			);
		}
		error(Status.UNAUTHORIZED, 'Invalid Email Address/Password');
	}

	const profile = Profiles.findOne(user.id);
	if (!profile) {
		Users.delete(user);
		error(Status.NOT_FOUND, 'Account Not Found; Register to Access NeisanWorks Inventory Solution');
	}

	user.attempts = 0;
	const save = Users.save(user);
	if (!save.success) {
		if (!PROD) console.log(save.errors);
		error(Status.INTERNAL_SERVER_ERROR, 'Failed to Authenticate User');
	}

	await createSession(user.id);

	return { message: `Welcome, ${profile.name}!` };
});

export const getUserID = query(() => {
	const client = getRequestEvent().getClientAddress();

	const session = Sessions.findOne({ client });
	if (!session) {
		return;
	}

	session.refresh();
	const save = Sessions.save(session);
	if (!save.success) {
		console.log(save.errors);
	}

	return session.userID;
});

export const createSession = command(IDSchema, async (userID) => {
	const client = getRequestEvent().getClientAddress();

	const existing = Sessions.findOne({ client });
	if (existing) {
		if (existing.expired) {
			const unauthenticate = Sessions.delete(existing);
			if (!unauthenticate.success) {
				if (!PROD) console.log(unauthenticate.errors);
				error(Status.INTERNAL_SERVER_ERROR, 'Failed to Unauthenticate User');
			}
			return;
		}

		existing.userID = userID;
		existing.refresh();
		const save = Sessions.save(existing);
		if (!save.success) {
			if (!PROD) console.log(save.errors);
			error(Status.INTERNAL_SERVER_ERROR, 'Failed to Refresh Session');
		}

		return;
	}

	const create = Sessions.create({ userID, client });
	if (!create.success) {
		if (!PROD) console.log(create.errors);
		error(Status.INTERNAL_SERVER_ERROR, 'Failed to Create Session');
	}
});
