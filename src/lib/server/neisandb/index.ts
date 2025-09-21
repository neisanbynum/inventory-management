import { SessionSchema } from '$lib/schema/auth';
import { InventoryItemSchema } from '$lib/schema/inventory';
import { TeamAuthoritySchema, TeamMemberSchema, TeamSchema } from '$lib/schema/team';
import { ProfileSchema, UserSchema } from '$lib/schema/user';
import { Database } from '@neisanworks/neisandb';
import { SessionModel } from './models/auth';
import { InventoryItemModel } from './models/inventory';
import { TeamAuthorityModel, TeamMemberModel, TeamModel } from './models/team';
import { ProfileModel, UserModel } from './models/user';

const database = new Database({ folder: 'src/lib/server/neisandb/data', autoload: true });

// Auth Collections
export const Sessions = database.collection({
	name: 'sessions',
	schema: SessionSchema,
	model: SessionModel,
	uniques: ['userID', 'client']
});

// User Collections
export const Users = database.collection({
	name: 'users',
	schema: UserSchema,
	model: UserModel,
	uniques: ['email']
});
export const Profiles = database.collection({
	name: 'profiles',
	schema: ProfileSchema,
	model: ProfileModel,
	uniques: ['email', 'phone']
});

// Team Collections
export const Teams = database.collection({
	name: 'teams',
	schema: TeamSchema,
	model: TeamModel,
	uniques: ['identifier']
});
export const TeamMembers = database.collection({
	name: 'team-members',
	schema: TeamMemberSchema,
	model: TeamMemberModel
});
export const TeamAuthorities = database.collection({
	name: 'team-authorities',
	schema: TeamAuthoritySchema,
	model: TeamAuthorityModel,
	uniques: ['teamID']
});

// Inventory Collections
export const InventoryItems = database.collection({
	name: 'inventory-items',
	schema: InventoryItemSchema,
	model: InventoryItemModel
});
