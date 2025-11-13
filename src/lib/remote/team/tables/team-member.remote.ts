import { query } from "$app/server";
import { getSessionUser } from "$lib/remote/auth/session.remote";
import { IDSchema } from "$lib/schema/$common";
import { TeamIdentifierSchema } from "$lib/schema/team";
import {
  Profiles,
  TeamMembers,
  TeamPermissions,
  Teams,
} from "$lib/server/neisandb";
import { Status } from "$lib/utils/endpoint-status";
import { error } from "@sveltejs/kit";
import assert from "node:assert";
import z from "zod/v4";

const GetTeamMembersTableDataParamSchema = z.object({
  teamID: IDSchema.optional(),
  identifier: TeamIdentifierSchema.optional(),
  json: z.boolean().default(true),
});

export const getTeamMembersTableData = query(
  GetTeamMembersTableDataParamSchema,
  async (params) => {
    const userID = await getSessionUser();
    if (userID === undefined) {
      error(Status.UNAUTHORIZED, "User Not Authenticated");
    }

    const team = await Teams.findOne(async (record, id) => {
      if (params.teamID) return id === params.teamID;
      if (params.identifier) return record.identifier === params.identifier;
      return false;
    });
    if (!team) {
      error(Status.NOT_FOUND, "Team Not Found");
    }
    const teamID = team.id;

    const permissions = await TeamPermissions.findOne((permissions) => permissions.teamID === teamID);
    if (!permissions || !permissions.authorized(userID, "manage")) {
      error(Status.FORBIDDEN, "User Not Authorized");
    }

    const members = await TeamMembers.findAndMap(
      async (member) => {
        if (member.teamID !== teamID) return false;
        if (!(await Profiles.exists((profile) => profile.userID === member.userID))) return false;
        if (!permissions.permissionOf(member.userID)) return false;

        return true;
      },
      async (member) => {
        const profile = await Profiles.findOne((profile) => profile.userID === member.userID);
		assert(profile !== undefined)
		const permission = permissions.permissionOf(userID)
		assert(permission !== undefined)
        return {
          permission: permission.toUpperCase(),
          ...profile.toJSON(),
          ...member.toJSON(),
        };
      }
    );
    return members ?? [];
  }
);
