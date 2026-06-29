import { Item } from "./gilded-rose";

export class Default {

    constructor(private readonly item: Item) { }

    updateDefaultItem() {
        const toSub = this.item.sellIn <= 0 ? 2 : 1;
        this.decreaseQuality(toSub);
    }

    private decreaseQuality(sub: number) {
        this.item.quality = Math.max(0, this.item.quality - sub);
    }
}