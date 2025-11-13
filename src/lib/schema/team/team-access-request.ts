import z from 'zod/v4';
import { IDSchema } from '../$common';
import { EmployeeIDSchema, TeamIdentifierSchema, TeamMemberPrefixSchema } from './$common';

export const TeamAccessRequestSchema = z.object({
	teamID: IDSchema,
	userID: IDSchema,
	employeeID: EmployeeIDSchema,
	prefix: TeamMemberPrefixSchema
});
export type TeamAccessRequestSchema = typeof TeamAccessRequestSchema;

export const TeamAccessRequestFormSchema = z.object({
	identifier: TeamIdentifierSchema,
	employeeID: EmployeeIDSchema,
	prefix: TeamMemberPrefixSchema
});
export type TeamAccessRequestFormSchema = typeof TeamAccessRequestFormSchema;
