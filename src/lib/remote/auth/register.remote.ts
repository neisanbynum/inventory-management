import { error } from "@sveltejs/kit";
import { hash } from "bcrypt";
import { command } from "$app/server";
import { PASSWORD_PEPPER } from "$env/static/private";
import { RegisterFormSchema } from "$lib/schema/auth";
import { Profiles, Users } from "$lib/server/neisandb";
import { Status } from "$lib/utils/endpoint-status";

const PROD = import.meta.env.PROD;

export const register = command(RegisterFormSchema, async (data) => {
	const existingUser = await Users.findOne(
		async (user) => user.email === data.email,
	);
	const existingProfile = await Profiles.findOne(
		async (profile) =>
			profile.email === data.email || profile.phone === data.phone,
	);
	if (existingUser || existingProfile) {
		error(
			Status.CONFLICT,
			"Email Address/Phone Number Associated with Existing User",
		);
	}

	const createdUser = await Users.insert({
		email: data.email,
		password: await hash(data.password + PASSWORD_PEPPER, 10),
	});
	if (!createdUser.success) {
		if (!PROD) console.log(createdUser.errors);
		error(Status.INTERNAL_SERVER_ERROR, "Failed to Create User");
	}

	const createdProfile = await Profiles.insert({
		userID: createdUser.data.id,
		last: data.last,
		first: data.first,
		middle: data.middle,
		prefermiddle: data.prefermiddle,
		email: data.email,
		phone: data.phone,
	});
	if (!createdProfile.success) {
		if (!PROD) console.log(createdProfile.errors);
		await Users.findOneAndDelete(createdUser.data.id);
		error(Status.INTERNAL_SERVER_ERROR, "Failed to Create Profile");
	}

	return { message: "Account Created Successfully!" };
});
