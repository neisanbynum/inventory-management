import { type Data, Model } from "@neisanworks/neisandb";
import { TeamAccessRequestSchema } from "$lib/schema/team";

export class TeamAccessRequestModel extends Model<TeamAccessRequestSchema> {
	teamID!: number;
	userID!: number;
	employeeID?: string;
	prefix?: string;

	constructor(data: Data, id: number) {
		super(TeamAccessRequestSchema, id);
		this.hydrate(data);
	}
}
