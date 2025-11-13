import { command, query } from '$app/server';
import { CreateTeamFormSchema, TeamGetFunctionParamSchema } from '$lib/schema/team';
import { TeamMembers, TeamPermissions, Teams } from '$lib/server/neisandb';
import { Status } from '$lib/utils/endpoint-status';
import { error } from '@sveltejs/kit';
import { getSessionUser } from '../auth/session.remote';
import assert from 'node:assert';

const PROD = import.meta.env.PROD;

export const createTeam = command(CreateTeamFormSchema, async (data) => {
	const userID = await getSessionUser();
	if (userID === undefined) {
		error(Status.UNAUTHORIZED, 'User Not Authenticated');
	}

	const conflict = await Teams.findOne((team) => team.identifier === data.identifier);
	if (conflict) {
		error(Status.CONFLICT, 'Team Identifier Already In Use');
	}

	const createdTeam = await Teams.insert({ identifier: data.identifier, name: data.name });
	if (!createdTeam.success) {
		if (!PROD) console.log(createdTeam.errors);
		error(Status.INTERNAL_SERVER_ERROR, 'Failed to Create Team');
	}
	const teamID = createdTeam.data.id;

	const createdMember = await TeamMembers.insert({
		teamID,
		userID,
		employeeID: data.employeeID,
		prefix: data.prefix
	});
	if (!createdMember.success) {
		if (!PROD) console.log(createdMember.errors);
		await Teams.findOneAndDelete(createdTeam.data.id);
		error(Status.INTERNAL_SERVER_ERROR, 'Failed to Create Team Member');
	}

	const createdAdmin = await TeamPermissions.insert({ teamID, admin: new Set([userID]) });
	if (!createdAdmin.success) {
		if (!PROD) console.log(createdAdmin.errors);
		await Teams.findOneAndDelete(createdTeam.data.id);
		await TeamMembers.findOneAndDelete(createdMember.data.id);
		error(Status.INTERNAL_SERVER_ERROR, 'Failed to Create Team Permissions');
	}

	return { message: 'Team Created Successfully' };
});

export const getTeam = query(
	TeamGetFunctionParamSchema.identifier,
	async ({ identifier, json }) => {
		const userID = await getSessionUser();
		if (userID === undefined) {
			error(Status.UNAUTHORIZED, 'User Not Authenticated');
		}

		const team = await Teams.findOne((team) => team.identifier === identifier);
		if (!team) {
			error(Status.NOT_FOUND, 'Team Not Found');
		}

		return json ? team.toJSON() : team;
	}
);

export const getAuthorizedTeams = query(async () => {
	const userID = await getSessionUser();
	if (userID === undefined) return [];

	const authorized = await TeamMembers.findAndMap(
		async (member) => {
			if (member.userID !== userID) return false;

			const permissions = await TeamPermissions.findOne(member.teamID);
			if (!permissions || !permissions.authorized(userID, 'view')) return false;

			if (!(await Teams.findOne(member.teamID))) return false;

			return true;
		},
		async (member) => {
			const team = (await Teams.findOne(member.teamID));
			assert(team !== undefined)
			const permission = (await TeamPermissions.findOneAndMap(
				(permissions) => permissions.teamID === team.id,
				async (permission) => {
					return permission.permissionOf(userID);
				}
			));
			return { ...team.toJSON(), permission };
		}
	);
	if (!authorized) return [];

	return authorized.sort((a, b) => a.identifier.localeCompare(b.identifier));
});
