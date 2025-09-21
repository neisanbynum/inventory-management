import z from 'zod/v4';
import { IDSchema, NameSchema, PhoneNumberSchema } from './$common';

export const PasswordSchema = z
	.string()
	.min(8, 'Password must be at least 8 characters')
	.regex(/[A-Z]/, 'Password must contain an uppercase letter')
	.regex(/[a-z]/, 'Password must contain a lowercase letter')
	.regex(/[0-9]/, 'Password must contain a number')
	.regex(/[^A-Za-z0-9]/, 'Password must contain a special character');
export type PasswordSchema = typeof PasswordSchema;

export const RegisterFormSchema = z.object({
	last: NameSchema('Invalid Last Name'),
	first: NameSchema('Invalid First Name'),
	middle: NameSchema('Invalid Middle Name').optional(),
	prefermiddle: z.boolean('Invalid Prefer Middle Name Value Type').default(false),
	email: z.email('Invalid Email Address'),
	phone: PhoneNumberSchema,
	password: PasswordSchema,
	confirmPassword: PasswordSchema
});
export type RegisterFormSchema = typeof RegisterFormSchema;

export const LoginFormSchema = z.object({
	email: z.email('Invalid Email Address'),
	password: z.string('Invalid Password Value Type').nonempty()
});
export type LoginFormSchema = typeof LoginFormSchema;

export const SessionExpiration = () => {
	return new Date(Date.now() + 1000 * 60 * 10);
};

export const SessionSchema = z.object({
	userID: IDSchema,
	client: z.ipv4('Invalid Client IP Address').or(z.string()),
	expiresIn: z.coerce
		.date('Invalid Session Expiration Value Type')
		.default(() => SessionExpiration())
});
export type SessionSchema = typeof SessionSchema;
