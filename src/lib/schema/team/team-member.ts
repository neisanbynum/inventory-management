import z from 'zod/v4';
import { IDSchema } from '../$common';
import { EmployeeIDSchema, TeamMemberPrefixSchema } from './$common';

export const TeamMemberSchema = z.object({
	teamID: IDSchema,
	userID: IDSchema,
	employeeID: EmployeeIDSchema,
	prefix: TeamMemberPrefixSchema
});
export type TeamMemberSchema = typeof TeamMemberSchema;
