import { query } from "$app/server";
import { TeamIdentifierSchema } from "$lib/schema/team";
import { InventoryItems, TeamPermissions, Teams } from "$lib/server/neisandb";
import { getSessionUser } from "../auth/session.remote";

export const getTeamInventory = query(TeamIdentifierSchema, async (identifier) => {
	const userID = await getSessionUser();
	if (userID === undefined) return [];

	const authorized = await Teams.findOneAndMap(
		(team) => team.identifier === identifier,
		async (team) => {
			return await TeamPermissions.findOneAndMap(
				(permissions) => permissions.teamID === team.id,
				async (permissions) => {
					return permissions.authorized(userID, "view");
				},
			);
		},
	);
	if (!authorized) return [];

	const items = await Teams.findOneAndMap(
		(team) => team.identifier === identifier,
		async (team) => {
			return await InventoryItems.findAndMap(
				(inventory) => inventory.teamID === team.id,
				(item) => Object.fromEntries(Object.entries(item)),
			);
		},
	);
	return items ?? [];
});
