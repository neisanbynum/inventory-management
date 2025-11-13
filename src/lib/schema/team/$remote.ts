import z from 'zod/v4';
import { TeamIdentifierSchema } from './$common';
import { IDSchema } from '../$common';
import { TeamPermissionLevelSchema } from './team-permissions';

export const TeamGetFunctionParamSchema = {
	id: z.object({
		teamID: IDSchema,
		json: z.boolean().default(true)
	}),
	identifier: z.object({
		identifier: TeamIdentifierSchema,
		json: z.boolean().default(true)
	}),
	profiles: {
		id: z.object({
			teamID: IDSchema,
			json: z.boolean().default(true),
			profiles: z.boolean().default(true)
		}),
		identifier: z.object({
			identifier: TeamIdentifierSchema,
			json: z.boolean().default(true),
			profiles: z.boolean().default(true)
		})
	}
};
export type TeamGetFunctionParamSchema = typeof TeamGetFunctionParamSchema;

export const GetAllTeamsParamSchema = z.object({
	startID: IDSchema.optional(),
	limit: z.number('Limit Must Be Numeric').optional()
});
export type GetAllTeamsParamSchema = typeof GetAllTeamsParamSchema;

export const TeamAccessRequestDecisionSchema = z.object({
	requestID: IDSchema,
	approved: z.boolean()
});
export type TeamAccessRequestDecisionSchema = typeof TeamAccessRequestDecisionSchema;

export const GetTeamMemberParamSchema = z.object({
	teamID: IDSchema,
	memberID: IDSchema,
	json: z.boolean().default(true)
});
export type GetTeamMemberParamSchema = typeof GetTeamMemberParamSchema;

export const IsTeamMemberAuthorizedParamSchema = z.object({
	identifier: TeamIdentifierSchema,
	authorize: TeamPermissionLevelSchema
});
