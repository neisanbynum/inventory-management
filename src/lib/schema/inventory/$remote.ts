import z from 'zod/v4';
import { InventoryItemSchema } from './inventory-item';
import { TeamIdentifierSchema } from '../team';

export const AddInventoryItemSchema = z.object({
	...InventoryItemSchema.omit({ teamID: true }).shape,
	identifier: TeamIdentifierSchema
});
export type AddInventoryItemSchema = typeof AddInventoryItemSchema;
export type AddInventoryItemInput = z.core.input<AddInventoryItemSchema>;
export type AddInventoryItemOutput = z.core.output<AddInventoryItemSchema>;
