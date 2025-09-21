import { TeamSchema } from '$lib/schema/team';
import { CollectionModel, type DBModelProperties } from '@neisanworks/neisandb';
import z from 'zod/v4';

export class TeamModel
	extends CollectionModel<TeamSchema>
	implements DBModelProperties<TeamSchema>
{
	id: number;
	identifier: string;
	name: string;

	constructor(data: z.core.output<TeamSchema>, id: number) {
		super(TeamSchema);
		this.id = id;
		this.identifier = data.identifier;
		this.name = data.name;
	}
}
