import { query } from "$app/server";
import { getSessionUser } from "$lib/remote/auth/session.remote";
import { IDSchema } from "$lib/schema/$common";
import { TeamIdentifierSchema } from "$lib/schema/team";
import {
  Profiles,
  TeamAccessRequests,
  TeamPermissions,
  Teams,
} from "$lib/server/neisandb";
import { Status } from "$lib/utils/endpoint-status";
import { error } from "@sveltejs/kit";
import assert from "node:assert";
import z from "zod/v4";

const GetTeamAccessRequestsTableDataParamSchema = z.object({
  teamID: IDSchema.optional(),
  identifier: TeamIdentifierSchema.optional(),
  json: z.boolean().default(true),
});

export const getTeamAccessRequestsTableData = query(
  GetTeamAccessRequestsTableDataParamSchema,
  async (params) => {
    const userID = await getSessionUser();
    if (userID === undefined) {
      error(Status.UNAUTHORIZED, "User Not Authenticated");
    }

    const team = params.teamID
      ? await Teams.findOne(params.teamID)
      : await Teams.findOne((team) => team.identifier === params.identifier);
    if (!team) {
      error(Status.NOT_FOUND, "Team Not Found");
    }
    const teamID = team.id;

    const permissions = await TeamPermissions.findOne(
      (permissions) => permissions.teamID === teamID
    );
    if (!permissions || !permissions.authorized(userID, "admin")) {
      error(Status.FORBIDDEN, "User Not Authorized");
    }

    const requests = await TeamAccessRequests.findAndMap(
      async (request) => {
        if (request.teamID !== teamID) return false;
        if (
          !(await Profiles.exists(
            (profile) => profile.userID === request.userID
          ))
        )
          return false;

        return true;
      },
      async (request) => {
        const profile = await Profiles.findOne(
          (profile) => profile.userID === request.userID
        );
        assert(profile !== undefined);
        return {
          ...profile.toJSON(),
          ...request.toJSON(),
        };
      }
    );
    return requests ?? [];
  }
);
