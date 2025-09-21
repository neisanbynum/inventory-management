import { InventoryItemSchema } from '$lib/schema/inventory';
import { CollectionModel, type DBModelProperties } from '@neisanworks/neisandb';
import z from 'zod/v4';

export class InventoryItemModel
	extends CollectionModel<InventoryItemSchema>
	implements DBModelProperties<InventoryItemSchema>
{
	id: number;
	teamID: number;
	itemNumber: string;
	name: string;
	allowableQuantity: number;
	onhand: number;
	price: number;
	location: string;
	description?: string;
	partNumber?: string;

	constructor(data: z.core.output<InventoryItemSchema>, id: number) {
		super(InventoryItemSchema);
		this.id = id;
		this.teamID = data.teamID;
		this.itemNumber = data.itemNumber;
		this.name = data.name;
		this.allowableQuantity = data.allowableQuantity;
		this.onhand = data.onhand;
		this.price = data.price;
		this.location = data.location;
		this.description = data.description;
		this.partNumber = data.partNumber;
	}

	get overstocked(): boolean {
		return this.onhand > this.allowableQuantity;
	}

	issue(quantity: number): boolean {
		if (quantity > this.onhand) return false;
		this.onhand -= quantity;
		return true;
	}

	restock(quantity: number) {
		if (quantity <= 0) throw new Error('Restock Quantity Must be Positive');
		this.onhand += quantity;
	}
}
