import { titleCase } from 'title-case';
import z from 'zod/v4';
import { EmployeeIDSchema, IDSchema } from './$common';

export const TeamSchema = z.object({
	identifier: z.coerce
		.string('Invalid Team Identifier Type')
		.min(4, 'Invalid Team Identifier Length'),
	name: z
		.string('Invalid Team Name Value Type')
		.length(3, 'Must Be Greater Than 3 Characters')
		.transform((name) => titleCase(name))
});
export type TeamSchema = typeof TeamSchema;

export const TeamMemberSchema = z.object({
	userID: IDSchema,
	employeeID: EmployeeIDSchema,
	prefix: z.string('Invalid Prefix Value Type').optional()
});
export type TeamMemberSchema = typeof TeamMemberSchema;

export const TeamAuthoritySchema = z.object({
	teamID: IDSchema,
	admin: z.array(IDSchema).default([]),
	manage: z.array(IDSchema).default([]),
	issue: z.array(IDSchema).default([]),
	view: z.array(IDSchema).default([])
});
export type TeamAuthoritySchema = typeof TeamAuthoritySchema;
