import { error } from "@sveltejs/kit";
import { command } from "$app/server";
import { LoginFormSchema } from "$lib/schema/auth";
import { Profiles, Users } from "$lib/server/neisandb";
import { Status } from "$lib/utils/endpoint-status";
import { createSession } from "./session.remote";

const PROD = import.meta.env.PROD;

export const login = command(LoginFormSchema, async (data) => {
	const user = await Users.findOne((user) => user.email === data.email);
	if (!user) {
		error(Status.UNAUTHORIZED, "Invalid Email Address/Password");
	}

	if (!user.authenticate(data.password)) {
		const update = await Users.findOneAndUpdate(user.id, (model) => {
			model.attempts++;
			return model;
		});
		if (!update.success) {
			if (!PROD) console.log(update.errors);
			error(Status.INTERNAL_SERVER_ERROR, "Failed to Authenticate User");
		}
		const updated = update.data;

		if (updated.locked) {
			error(
				Status.LOCKED,
				"Authentication Attempts Exceeded; Contact a Team Admin to Unlock Account",
			);
		}
		error(Status.UNAUTHORIZED, "Invalid Email Address/Password");
	}

	const profile = await Profiles.findOne((profile) => profile.userID === user.id);
	if (!profile) {
		await Users.findOneAndDelete(user.id);
		error(
			Status.NOT_FOUND,
			"Account Not Found; Register to Access NeisanWorks Inventory Solution",
		);
	}

	const attemptReset = await Users.findOneAndUpdate(user.id, (model) => {
		model.attempts = 0;
		return model;
	});
	if (!attemptReset.success) {
		if (!PROD) console.log(attemptReset.errors);
		error(Status.INTERNAL_SERVER_ERROR, "Failed to Authenticate User");
	}

	await createSession(user.id);

	return { message: `Welcome, ${profile.name}!` };
});
