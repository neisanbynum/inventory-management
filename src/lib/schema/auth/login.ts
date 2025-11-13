import z from 'zod/v4';

export const LoginFormSchema = z.object({
	email: z.email('Invalid Email Address'),
	password: z.string('Invalid Password Value Type').nonempty()
});
export type LoginFormSchema = typeof LoginFormSchema;
