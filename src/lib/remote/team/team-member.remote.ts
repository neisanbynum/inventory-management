import { query } from "$app/server";
import { error } from "@sveltejs/kit";
import { getSessionUser } from "../auth/session.remote";
import { Status } from "$lib/utils/endpoint-status";
import {
  Profiles,
  TeamMembers,
  TeamPermissions,
  Teams,
} from "$lib/server/neisandb";
import {
  GetTeamMemberParamSchema,
  IsTeamMemberAuthorizedParamSchema,
  TeamGetFunctionParamSchema,
} from "$lib/schema/team/$remote";
import type { ProfileModel } from "$lib/server/neisandb/models/user";

export const getTeamMembership = query(
  TeamGetFunctionParamSchema.id,
  async ({ teamID, json }) => {
    const userID = await getSessionUser();
    if (userID === undefined) {
      error(Status.UNAUTHORIZED, "User Not Authenticated");
    }

    const membership = await TeamMembers.findOne(
      (membership) =>
        membership.teamID === teamID && membership.userID === userID
    );
    if (!membership) {
      error(Status.NOT_FOUND, "Team Membership Not Found");
    }

    return json ? membership.toJSON() : membership;
  }
);

export const getTeamMember = query(
  GetTeamMemberParamSchema,
  async ({ teamID, memberID, json }) => {
    const userID = await getSessionUser();
    if (userID === undefined) {
      error(Status.UNAUTHORIZED, "User Not Authenticated");
    }

    const permissions = await TeamPermissions.findOne(
      (permissions) => permissions.teamID === teamID
    );
    if (!permissions || !permissions.authorized(userID, "manage")) {
      error(Status.FORBIDDEN, "User Not Authorized");
    }

    const member = await TeamMembers.findOne(
      (membership) =>
        membership.teamID === teamID && membership.userID === memberID
    );
    if (!member) {
      error(Status.NOT_FOUND, "Team Member Not Found");
    }

    return json ? member.toJSON() : member;
  }
);

export const getTeamMembers = query(
  TeamGetFunctionParamSchema.identifier,
  async ({ identifier, json }) => {
    const userID = await getSessionUser();
    if (userID === undefined) {
      error(Status.UNAUTHORIZED, "User Not Authenticated");
    }

    const team = await Teams.findOne((team) => team.identifier === identifier);
    if (!team) {
      error(Status.NOT_FOUND, "Team Not Found");
    }
    const teamID = team.id;

    const permissions = await TeamPermissions.findOne(
      (permissions) => permissions.teamID === teamID
    );
    if (!permissions || !permissions.authorized(userID, "manage")) {
      error(Status.FORBIDDEN, "User Not Authorized");
    }

    const members = await TeamMembers.findAndMap(
      (member) => member.teamID === teamID,
      (member) => (json ? member.toJSON() : member)
    );
    return members ?? [];
  }
);

export const getTeamMemberProfiles = query(
  TeamGetFunctionParamSchema.identifier,
  async ({ identifier, json }) => {
    const members = await getTeamMembers({ identifier, json });
    const profiles: Array<ProfileModel> = [];
    members.forEach(async (member) => {
      const profile = await Profiles.findOne(
        (profile) => profile.userID === member.userID
      );
      if (profile) profiles.push(profile);
    });

    return json ? profiles.map((profile) => profile.toJSON()) : profiles;
  }
);

export const isTeamMemberAuthorized = query(
  IsTeamMemberAuthorizedParamSchema,
  async (params) => {
    const userID = await getSessionUser();
    if (userID === undefined) return false;

    const authorized = await Teams.findOneAndMap(
      (team) => team.identifier === params.identifier,
      async (team) => {
        return await TeamPermissions.findOneAndMap(
          (permissions) => permissions.teamID === team.id,
          async (permissions) => {
            return permissions.authorized(userID, params.authorize);
          }
        );
      }
    );
    return authorized ?? false;
  }
);
