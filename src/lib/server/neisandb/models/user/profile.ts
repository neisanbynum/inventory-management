import { type Data, Model } from "@neisanworks/neisandb";
import { ProfileSchema } from "$lib/schema/user";

export class ProfileModel extends Model<ProfileSchema> {
	userID!: number;
	last!: string;
	first!: string;
	middle?: string;
	prefermiddle!: boolean;
	email!: string;
	phone!: string;

	constructor(data: Data, id: number) {
		super(ProfileSchema, id);
		this.hydrate(data);
	}

	get contact(): Record<"email" | "phone", string> {
		return {
			email: this.email,
			phone: this.phone,
		};
	}

	get name(): string {
		return `${this.middle && this.prefermiddle ? this.middle : this.first} ${this.last}`;
	}

	get fullname(): string {
		return `${this.first}${this.middle ? ` ${this.middle}` : ""} ${this.last}`;
	}
}
