import z from 'zod/v4';
import { EmailSchema, IDSchema, NameSchema, PhoneNumberSchema } from './$common';

export const UserSchema = z.object({
	email: EmailSchema,
	password: z.string('Invalid User Password Value Type').length(60, 'User Password Not Hashed'),
	attempts: z
		.number('Invalid User Authentication Attempt Value Type')
		.min(0, 'Invalid User Authentication Attempt Value')
		.default(0)
});
export type UserSchema = typeof UserSchema;

export const ProfileSchema = z.object({
	userID: IDSchema,
	last: NameSchema('Invalid Last Name'),
	first: NameSchema('Invalid First Name'),
	middle: NameSchema('Invalid Middle Name').optional(),
	prefermiddle: z.boolean('Invalid Prefer Middle Name Value Type').default(false),
	email: EmailSchema,
	phone: PhoneNumberSchema
});
export type ProfileSchema = typeof ProfileSchema;
