import z from "zod/v4";
import { IDSchema } from "../$common";

export const TeamPermissionsSchema = z.object({
	teamID: IDSchema,
	admin: z.set(z.number()).default(new Set()),
	manage: z.set(z.number()).default(new Set()),
	issue: z.set(z.number()).default(new Set()),
	view: z.set(z.number()).default(new Set()),
});
export type TeamPermissionsSchema = typeof TeamPermissionsSchema;

export const TeamPermissionLevelSchema = TeamPermissionsSchema.keyof().exclude([
	"teamID",
]);
export type TeamPermissionLevelSchema = typeof TeamPermissionLevelSchema;
