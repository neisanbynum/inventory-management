import { compare } from 'bcrypt';
import z from 'zod/v4';
import { UserSchema } from '$lib/schema/user';
import { CollectionModel, type DBModelProperties } from '@neisanworks/neisandb';
import { PASSWORD_PEPPER } from '$env/static/private';

export class UserModel
	extends CollectionModel<UserSchema>
	implements DBModelProperties<UserSchema>
{
	id: number;
	email: string;
	password: string;
	attempts: number;

	constructor(data: z.core.output<UserSchema>, id: number) {
		super(UserSchema);
		this.id = id;
		this.email = data.email;
		this.password = data.password;
		this.attempts = data.attempts;
	}

	get locked(): boolean {
		return this.attempts >= 3;
	}

	async authenticate(password: string): Promise<boolean> {
		return await compare(password + PASSWORD_PEPPER, this.password);
	}
}
