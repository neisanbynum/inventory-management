import { titleCase } from 'title-case';
import z from 'zod/v4';

export const TeamIdentifierSchema = z.coerce
	.string('Invalid Team Identifier Type')
	.min(4, 'Must Be At Least 4 Characters');
export type TeamIdentifierSchema = typeof TeamIdentifierSchema;

export const TeamNameSchema = z
	.string('Invalid Team Name Value Type')
	.min(3, 'Must Be At Least 3 Characters')
	.transform((name) => titleCase(name));
export type TeamNameSchema = typeof TeamNameSchema;

export const EmployeeIDSchema = z.coerce.string('Employee ID Must Be Alpha-Numeric').optional();
export type EmployeeIDSchema = typeof EmployeeIDSchema;

export const TeamMemberPrefixSchema = z.string('Prefix Must Be Alpha-Numeric').optional();
export type TeamMemberPrefixSchema = typeof TeamMemberPrefixSchema;
