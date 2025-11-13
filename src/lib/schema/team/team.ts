import z from 'zod/v4';
import {
	EmployeeIDSchema,
	TeamIdentifierSchema,
	TeamMemberPrefixSchema,
	TeamNameSchema
} from './$common';

export const TeamSchema = z.object({
	identifier: TeamIdentifierSchema,
	name: TeamNameSchema
});
export type TeamSchema = typeof TeamSchema;

export const CreateTeamFormSchema = z.object({
	identifier: TeamIdentifierSchema,
	name: TeamNameSchema,
	employeeID: EmployeeIDSchema,
	prefix: TeamMemberPrefixSchema
});
export type CreateTeamFormSchema = typeof CreateTeamFormSchema;
