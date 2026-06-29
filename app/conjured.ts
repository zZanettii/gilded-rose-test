import { Item } from "./gilded-rose";

export class Conjured {
    constructor(private readonly item: Item) { }

    updateConjured() {
        const toSub = this.item.sellIn >= 0 ? 2 : 4;
        this.decreaseQualityConjured(toSub);
    }

    private decreaseQualityConjured(sub: number) {
        this.item.quality = Math.max(0, this.item.quality - sub);
    }
}