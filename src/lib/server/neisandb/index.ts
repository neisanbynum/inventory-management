import path from "node:path";
import { DataBase } from "@neisanworks/neisandb";
import { SessionSchema } from "$lib/schema/auth";
import { InventoryItemSchema } from "$lib/schema/inventory";
import {
  TeamAccessRequestSchema,
  TeamMemberSchema,
  TeamPermissionsSchema,
  TeamSchema,
} from "$lib/schema/team";
import { ProfileSchema, UserSchema } from "$lib/schema/user";
import { SessionModel } from "./models/auth";
import { InventoryItemModel } from "./models/inventory";
import {
  TeamAccessRequestModel,
  TeamMemberModel,
  TeamModel,
  TeamPermissionsModel,
} from "./models/team";
import { ProfileModel, UserModel } from "./models/user";

const database = new DataBase({
  directory: path.join(process.cwd(), "src/lib/server/neisandb"),
  concurrency: 30,
});

// Auth Collections
export const Sessions = database.collection({
  name: "sessions",
  schema: SessionSchema,
  model: SessionModel,
  uniques: ["userID", "client"],
});

// User Collections
export const Users = database.collection({
  name: "users",
  schema: UserSchema,
  model: UserModel,
  uniques: ["email"],
});
export const Profiles = database.collection({
  name: "profiles",
  schema: ProfileSchema,
  model: ProfileModel,
  uniques: ["email", "phone"],
});

// Team Collections
export const Teams = database.collection({
  name: "teams",
  schema: TeamSchema,
  model: TeamModel,
  uniques: ["identifier"],
});
export const TeamAccessRequests = database.collection({
  name: "team-access-requests",
  schema: TeamAccessRequestSchema,
  model: TeamAccessRequestModel,
  uniques: ["teamID"],
});
export const TeamMembers = database.collection({
  name: "team-members",
  schema: TeamMemberSchema,
  model: TeamMemberModel,
});
export const TeamPermissions = database.collection({
  name: "team-permissions",
  schema: TeamPermissionsSchema,
  model: TeamPermissionsModel,
  uniques: ["teamID"],
});

// Inventory Collections
export const InventoryItems = database.collection({
  name: "inventory-items",
  schema: InventoryItemSchema,
  model: InventoryItemModel,
});
