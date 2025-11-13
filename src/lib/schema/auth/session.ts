import z from 'zod/v4';
import { IDSchema } from '../$common';

export const SessionExpiration = () => {
	return new Date(Date.now() + 1000 * 60 * 10);
};

export const SessionSchema = z.object({
	userID: IDSchema,
	client: z.ipv4('Invalid Client IP Address').or(z.string()),
	expiresAt: z.coerce
		.date('Invalid Session Expiration Value Type')
		.default(() => SessionExpiration())
});
export type SessionSchema = typeof SessionSchema;
