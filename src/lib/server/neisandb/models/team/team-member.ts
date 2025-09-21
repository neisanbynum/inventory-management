import { TeamMemberSchema } from '$lib/schema/team';
import { CollectionModel, type DBModelProperties } from '@neisanworks/neisandb';
import z from 'zod/v4';

export class TeamMemberModel
	extends CollectionModel<TeamMemberSchema>
	implements DBModelProperties<TeamMemberSchema>
{
	id: number;
	userID: number;
	employeeID?: string;
	prefix?: string;

	constructor(data: z.core.output<TeamMemberSchema>, id: number) {
		super(TeamMemberSchema);
		this.id = id;
		this.userID = data.userID;
		this.employeeID = data.employeeID;
		this.prefix = data.prefix;
	}
}
