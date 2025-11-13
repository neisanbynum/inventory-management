import { type Data, Model } from "@neisanworks/neisandb";
import type z from "zod/v4";
import { TeamPermissionsSchema } from "$lib/schema/team";

export const AuthorityLevels = new Set<AuthorityLevel>([
	"admin",
	"manage",
	"issue",
	"view",
]);
export type AuthorityLevel = keyof Omit<
	z.core.output<TeamPermissionsSchema>,
	"teamID"
>;
const AuthorityHierarchy = new Map<AuthorityLevel, Array<AuthorityLevel>>([
	["admin", ["admin"]],
	["manage", ["admin", "manage"]],
	["issue", ["admin", "manage", "issue"]],
	["view", ["admin", "manage", "issue", "view"]],
]);

export class TeamPermissionsModel extends Model<TeamPermissionsSchema> {
	readonly teamID!: number;
	readonly admin!: Set<number>;
	readonly manage!: Set<number>;
	readonly issue!: Set<number>;
	readonly view!: Set<number>;

	constructor(data: Data, id: number) {
		super(TeamPermissionsSchema, id);
		this.hydrate(data);
	}

	permissionOf(userID: number): AuthorityLevel | undefined {
		for (const [authority] of AuthorityHierarchy) {
			if (this[authority] instanceof Set && this[authority].has(userID)) {
				return authority;
			}
		}
	}

	authorized(userID: number, level: AuthorityLevel): boolean {
		return (
			AuthorityHierarchy.get(level)?.some((role) => {
				return this[role].has(userID);
			}) ?? false
		);
	}

	revoke(userID: number, level: AuthorityLevel | Array<AuthorityLevel>) {
		const revoked = Array.isArray(level) ? level : [level];
		revoked.forEach((authority) => {
			if (this[authority] instanceof Set && this[authority].has(userID)) {
				this[authority].delete(userID);
			}
		});
	}

	assign(userID: number, level: AuthorityLevel) {
		AuthorityHierarchy.keys().forEach((authority) => {
			if (!(this[authority] instanceof Set)) return;

			if (authority === level) {
				this[authority].add(userID);
			} else {
				this[authority].delete(userID);
			}
		});
	}
}
