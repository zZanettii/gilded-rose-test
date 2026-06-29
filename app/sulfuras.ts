import { Item } from "./gilded-rose";

export class Sulfuras {
    constructor(private readonly item: Item) { }

    updateSulfuras() {
        const sulfurasItem: Item = {
            name: this.item.name,
            sellIn: this.item.sellIn,
            quality: 80
        }
        return sulfurasItem;
    }
}