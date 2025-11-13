// See https://svelte.dev/docs/kit/types#app.d.ts

import type { SessionModel } from '$lib/server/neisandb/models/auth';
import type { AuthorityLevel } from '$lib/server/neisandb/models/team';

// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			pathname?: string;
			userID?: number;
			authority?: AuthorityLevel;
			session?: SessionModel;
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
