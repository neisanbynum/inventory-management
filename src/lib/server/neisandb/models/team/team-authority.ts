import { TeamAuthoritySchema } from '$lib/schema/team';
import { CollectionModel, type DBModelProperties } from '@neisanworks/neisandb';
import z from 'zod/v4';

type AuthorityLevel = keyof Omit<z.core.output<TeamAuthoritySchema>, 'teamID'>;
const AuthorityHierarchy = new Map<AuthorityLevel, Array<AuthorityLevel>>([
	['admin', ['admin']],
	['manage', ['admin', 'manage']],
	['issue', ['admin', 'manage', 'issue']],
	['view', ['admin', 'manage', 'issue', 'view']]
]);

export class TeamAuthorityModel
	extends CollectionModel<TeamAuthoritySchema>
	implements DBModelProperties<TeamAuthoritySchema>
{
	id: number;
	teamID: number;
	admin: Array<number>;
	manage: Array<number>;
	issue: Array<number>;
	view: Array<number>;

	constructor(data: z.core.output<TeamAuthoritySchema>, id: number) {
		super(TeamAuthoritySchema);
		this.id = id;
		this.teamID = data.teamID;
		this.admin = data.admin;
		this.manage = data.manage;
		this.issue = data.issue;
		this.view = data.view;
	}

	roleOf(userID: number): AuthorityLevel | undefined {
		for (const [authority] of AuthorityHierarchy) {
			if (Array.isArray(this[authority]) && this[authority].includes(userID)) return authority;
		}
	}

	authorized(userID: number, level: AuthorityLevel): boolean {
		return AuthorityHierarchy.get(level)?.some((role) => this[role].includes(userID)) ?? false;
	}

	revoke(userID: number, level: AuthorityLevel | Array<AuthorityLevel>) {
		const revoked = Array.isArray(level) ? level : [level];
		revoked.forEach((authority) => {
			if (!Array.isArray(this[authority]) || !this[authority].includes(userID)) return;

			this[authority] = this[authority].filter((id) => id !== userID);
		});
	}

	assign(userID: number, level: AuthorityLevel) {
		AuthorityHierarchy.keys().forEach((authority) => {
			if (!Array.isArray(this[authority])) return;

			if (authority === level && !this[authority].includes(userID)) {
				this[authority].push(userID);
			} else {
				this.revoke(userID, authority);
			}
		});
	}
}
