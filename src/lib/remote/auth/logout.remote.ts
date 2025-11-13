import { command, getRequestEvent } from "$app/server";
import { Sessions } from "$lib/server/neisandb";
import { getSessionUser } from "./session.remote";

export const logout = command(async () => {
	console.log("Logging out...");
	await Sessions.findAndDelete(async (session) => {
		return (
			session.client === getRequestEvent().getClientAddress() ||
			session.userID === (await getSessionUser())
		);
	});
});
