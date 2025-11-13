import { error, redirect } from "@sveltejs/kit";
import { command, getRequestEvent, query } from "$app/server";
import { IDSchema } from "$lib/schema/$common";
import { Sessions } from "$lib/server/neisandb";
import { Status } from "$lib/utils/endpoint-status";

const PROD = import.meta.env.PROD;

export const createSession = command(IDSchema, async (userID) => {
	const client = getRequestEvent().getClientAddress();

	const existing = await Sessions.findOne((session) => session.client === client);
	if (existing) {
		if (existing.expired) {
			const unauthenticate = await Sessions.findOneAndDelete(existing.id);
			if (!unauthenticate) {
				error(Status.INTERNAL_SERVER_ERROR, "Failed to Unauthenticate User");
			}

			return;
		}

		const refreshed = await Sessions.findOneAndUpdate(existing.id, (session) => {
			session.userID = userID;
			session.refresh();
			return session;
		});
		if (!refreshed.success) {
			if (!PROD) console.log(refreshed.errors);
			error(Status.INTERNAL_SERVER_ERROR, "Failed to Refresh Session");
		}

		return;
	}

	const create = await Sessions.insert({ userID, client });
	if (!create.success) {
		if (!PROD) console.log(create.errors);
		error(Status.INTERNAL_SERVER_ERROR, "Failed to Create Session");
	}
});

export const getSessionUser = query(async () => {
	const client = getRequestEvent().getClientAddress();

	const session = await Sessions.findOne((session) => session.client === client);
	if (!session) {
		return;
	}

	if (session.expired) {
		await Sessions.findOneAndDelete(session.id);
		redirect(Status.TEMPORARY_REDIRECT, "/auth");
	}

	const refreshed = await Sessions.findOneAndUpdate(session.id, (session) => {
		session.refresh();
		return session;
	});
	if (!refreshed.success) {
		console.log(refreshed.errors);
	}

	return session.userID;
});
