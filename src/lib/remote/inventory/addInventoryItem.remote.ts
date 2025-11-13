import { command } from '$app/server';
import { AddInventoryItemSchema } from '$lib/schema/inventory';
import { error } from '@sveltejs/kit';
import { getSessionUser } from '../auth/session.remote';
import { Status } from '$lib/utils/endpoint-status';
import { InventoryItems, TeamPermissions, Teams } from '$lib/server/neisandb';

export const addInventoryItem = command(AddInventoryItemSchema, async ({ identifier, ...item }) => {
	const userID = await getSessionUser();
	if (userID === undefined) {
    error(Status.UNAUTHORIZED, "User Not Authenticated");
  }

	const team = await Teams.findOne((team) => team.identifier === identifier);
	if (!team) {
		error(Status.NOT_FOUND, 'Team Not Found');
	}
	const teamID = team.id;

	const authorized = await TeamPermissions.findOneAndMap((permissions) => permissions.teamID === teamID, async (permissions) => {
		return permissions.authorized(userID, 'manage');
	});
	if (!authorized) {
		error(Status.FORBIDDEN, 'User Not Authorized');
	}

	const created = await InventoryItems.insert({ ...item, teamID });
	if (!created.success) {
		if (!import.meta.env.PROD) console.log(created.errors);
		error(Status.INTERNAL_SERVER_ERROR, 'Failed to Add Inventory Item');
	}

	return { message: 'Inventory Item Added' };
});
