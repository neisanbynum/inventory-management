import { type Data, Model } from "@neisanworks/neisandb";
import { InventoryItemSchema } from "$lib/schema/inventory";

export class InventoryItemModel extends Model<InventoryItemSchema> {
	teamID!: number;
	itemNumber!: string;
	name!: string;
	allowableQuantity!: number;
	onhand!: number;
	price!: number;
	location!: string;
	description?: string;
	partNumber?: string;

	constructor(data: Data, id: number) {
		super(InventoryItemSchema, id);
		this.hydrate(data);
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
		if (quantity <= 0) throw new Error("Restock Quantity Must be Positive");
		this.onhand += quantity;
	}
}
