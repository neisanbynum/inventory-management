import { type Data, Model } from "@neisanworks/neisandb";
import { compare } from "bcrypt";
import { PASSWORD_PEPPER } from "$env/static/private";
import { UserSchema } from "$lib/schema/user";

export class UserModel extends Model<UserSchema> {
	email!: string;
	password!: string;
	attempts: number = 0;

	constructor(data: Data, id: number) {
		super(UserSchema, id);
		this.hydrate(data);
	}

	get locked(): boolean {
		return this.attempts >= 3;
	}

	async authenticate(password: string): Promise<boolean> {
		return await compare(password + PASSWORD_PEPPER, this.password);
	}
}
