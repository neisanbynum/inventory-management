import z from 'zod/v4';
import { IDSchema } from '../$common';

export const InventoryItemSchema = z.object({
	teamID: IDSchema,
	itemNumber: z.coerce.string('Invalid Item Number Value Type').nonempty(),
	name: z.string('Invalid Item Name Value Type').nonempty().toUpperCase(),
	description: z.string('Invalid Item Description Value Type').optional(),
	partNumber: z.coerce.string('Invalid Item Part Number Type').optional(),
	allowableQuantity: z.coerce
		.number('Invalid Item Allowable Quantity Value Type')
		.positive('Invalid Item Allowable Quantity')
		.default(999),
	onhand: z.coerce
		.number('Invalid Item On-Hand Quantity Value Type')
		.nonnegative('Invalid Item On-Hand Quantity')
		.default(0),
	price: z.coerce
		.number('Invalid Item Price Value Type')
		.nonnegative('Invalid Item Price')
		.default(0),
	location: z.coerce.string('Invalid Item Location Value Type')
});
export type InventoryItemSchema = typeof InventoryItemSchema;
