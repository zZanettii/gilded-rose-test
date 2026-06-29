import { Item } from "./gilded-rose";

export class AgedBrie {
    constructor(private readonly item: Item) { }

    updateAgedBrie() {
        const toSum = this.item.sellIn <= 0 ? 2 : 1;
        this.increaseQuality(toSum);
    }

    private increaseQuality(sum: number) {
        this.item.quality = Math.min(50, this.item.quality + sum);
    }
}