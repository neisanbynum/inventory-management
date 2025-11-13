import { command, query } from "$app/server";
import { error } from "@sveltejs/kit";
import { getSessionUser } from "../auth/session.remote";
import { Status } from "$lib/utils/endpoint-status";
import {
  TeamAccessRequests,
  TeamMembers,
  TeamPermissions,
  Teams,
} from "$lib/server/neisandb";
import {
  TeamAccessRequestDecisionSchema,
  TeamAccessRequestFormSchema,
  TeamGetFunctionParamSchema,
} from "$lib/schema/team";

const PROD = import.meta.env.PROD;

export const createTeamAccessRequest = command(
  TeamAccessRequestFormSchema,
  async (data) => {
    const userID = await getSessionUser();
    if (userID === undefined) {
      error(Status.UNAUTHORIZED, "User Not Authenticated");
    }

    const team = await Teams.findOne(
      (team) => team.identifier === data.identifier
    );
    if (!team) {
      error(Status.NOT_FOUND, "Team Not Found");
    }

    const requested = await TeamAccessRequests.insert({
      userID,
      teamID: team.id,
      employeeID: data.employeeID,
      prefix: data.prefix,
    });
    if (!requested.success) {
      if (!PROD) console.log(requested.errors);
      error(
        Status.INTERNAL_SERVER_ERROR,
        "Failed to Submit Team Access Request"
      );
    }

    return { message: "Team Access Request Submitted" };
  }
);

export const getTeamAccessRequests = query(
  TeamGetFunctionParamSchema.id,
  async ({ teamID, json }) => {
    const userID = await getSessionUser();
    if (userID === undefined) {
      error(Status.UNAUTHORIZED, "User Not Authenticated");
    }

    const permissions = await TeamPermissions.findOne(teamID);
    if (!permissions || !permissions.authorized(userID, "admin")) {
      error(Status.UNAUTHORIZED, "User Not Authorized");
    }

    const requests = await TeamAccessRequests.find(
      (request) => request.teamID === teamID
    );
    if (!requests) return [];

    return json ? requests.map((request) => request.toJSON()) : requests;
  }
);

export const makeTeamAccessRequestDecision = command(
  TeamAccessRequestDecisionSchema,
  async (data) => {
    const userID = await getSessionUser();
    if (userID === undefined) {
      error(Status.UNAUTHORIZED, "User Not Authenticated");
    }

    const request = await TeamAccessRequests.findOne(data.requestID);
    if (!request) {
      error(Status.NOT_FOUND, "Team Access Request Not Found");
    }

    const permissions = await TeamPermissions.findOne(request.teamID);
    if (!permissions || !permissions.authorized(userID, "admin")) {
      error(Status.UNAUTHORIZED, "User Not Authorized");
    }

    if (!data.approved) {
      const deleted = await TeamAccessRequests.findOneAndDelete(request.id);
      if (!deleted) {
        error(
          Status.INTERNAL_SERVER_ERROR,
          "Failed to Deny Team Access Request"
        );
      }

      return { message: "Team Access Request Denied" };
    }

    const approved = await TeamMembers.insert(request.toJSON());
    if (!approved.success) {
      if (!PROD) console.log(approved.errors);
      error(
        Status.INTERNAL_SERVER_ERROR,
        "Failed to Approve Team Access Request"
      );
    }
    await TeamAccessRequests.findOneAndDelete(request.id);

    const authorized = await TeamPermissions.findOneAndUpdate(
      permissions.id,
      async (team) => {
        team.assign(request.userID, "view");
        return team;
      }
    );
    if (!authorized.success) {
      if (!PROD) console.log(authorized.errors);
      await TeamAccessRequests.insert(request.toJSON());
      await TeamMembers.findOneAndDelete(approved.data.id);
      error(
        Status.INTERNAL_SERVER_ERROR,
        "Failed to Save Team Member Permissions"
      );
    }

    return { message: "Team Access Request Approved" };
  }
);
