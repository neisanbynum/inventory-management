import { ProfileSchema } from '$lib/schema/user';
import { CollectionModel, type DBModelProperties } from '@neisanworks/neisandb';
import z from 'zod/v4';

export class ProfileModel
	extends CollectionModel<ProfileSchema>
	implements DBModelProperties<ProfileSchema>
{
	id: number;
	last: string;
	first: string;
	middle?: string;
	prefermiddle: boolean;
	email: string;
	phone: string;

	constructor(data: z.core.output<ProfileSchema>, id: number) {
		super(ProfileSchema);
		this.id = id;
		this.last = data.last;
		this.first = data.first;
		this.middle = data.middle;
		this.prefermiddle = data.prefermiddle;
		this.email = data.email;
		this.phone = data.phone;
	}

	get contact(): Record<'email' | 'phone', string> {
		return {
			email: this.email,
			phone: this.phone
		};
	}

	get name(): string {
		return `${this.middle && this.prefermiddle ? this.middle : this.first} ${this.last}`;
	}

	get fullname(): string {
		return `${this.first}${this.middle ? ` ${this.middle}` : ''} ${this.last}`;
	}
}
