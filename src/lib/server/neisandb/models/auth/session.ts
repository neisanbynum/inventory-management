import { type Data, Model } from "@neisanworks/neisandb";
import { SessionExpiration, SessionSchema } from "$lib/schema/auth";

export class SessionModel extends Model<SessionSchema> {
	userID!: number;
	client!: string;
	expiresAt!: Date;

	constructor(data: Data, id: number) {
		super(SessionSchema, id);
		this.hydrate(data);
	}

	get expired(): boolean {
		return Date.now() > this.expiresAt.getTime();
	}

	refresh(): void {
		this.expiresAt = SessionExpiration();
	}
}
