import { type Data, Model } from "@neisanworks/neisandb";
import { TeamMemberSchema } from "$lib/schema/team";

export class TeamMemberModel extends Model<TeamMemberSchema> {
	readonly teamID!: number;
	readonly userID!: number;
	employeeID?: string;
	prefix?: string;

	constructor(data: Data, id: number) {
		super(TeamMemberSchema, id);
		this.hydrate(data);
	}
}
