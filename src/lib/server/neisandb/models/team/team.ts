import { type Data, Model } from "@neisanworks/neisandb";
import { TeamSchema } from "$lib/schema/team";

export class TeamModel extends Model<TeamSchema> {
	identifier!: string;
	name!: string;

	constructor(data: Data, id: number) {
		super(TeamSchema, id);
		this.hydrate(data);
	}
}
