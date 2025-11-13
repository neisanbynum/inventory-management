import z from 'zod';
import { NameSchema, PhoneNumberSchema } from '../$common';
import { PasswordSchema } from './$common';

export const RegisterFormSchema = z
	.object({
		last: NameSchema('Invalid Last Name'),
		first: NameSchema('Invalid First Name'),
		middle: NameSchema('Invalid Middle Name').optional(),
		prefermiddle: z.boolean('Invalid Prefer Middle Name Value Type').default(false),
		email: z.email('Invalid Email Address'),
		phone: PhoneNumberSchema,
		password: PasswordSchema,
		confirmPassword: PasswordSchema
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: 'Passwords Does Not Match',
		path: ['confirmPassword']
	});
export type RegisterFormSchema = typeof RegisterFormSchema;
