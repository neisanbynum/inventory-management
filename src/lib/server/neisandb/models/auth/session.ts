import { SessionExpiration, SessionSchema } from '$lib/schema/auth';
import { CollectionModel, type DBModelProperties } from '@neisanworks/neisandb';
import z from 'zod/v4';

export class SessionModel
	extends CollectionModel<SessionSchema>
	implements DBModelProperties<SessionSchema>
{
	id: number;
	userID: number;
	client: string;
	expiresIn: Date;

	constructor(data: z.core.output<SessionSchema>, id: number) {
		super(SessionSchema);
		this.id = id;
		this.userID = data.userID;
		this.client = data.client;
		this.expiresIn = data.expiresIn;
	}

	get expired(): boolean {
		return this.expiresIn > new Date();
	}

	refresh(): void {
		this.expiresIn = SessionExpiration();
	}
}
