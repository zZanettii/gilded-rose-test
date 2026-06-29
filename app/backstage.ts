import { Item } from "./gilded-rose";

export class Backstage {
    constructor(private readonly item: Item) { }

    updateBackStage() {
        if (this.item.sellIn < 0) return this.item.quality = 0;

        const amount = this.item.sellIn > 10 ? 1 :
            this.item.sellIn > 5 ? 2 : 3

        this.increaseQualityBackStage(amount);
    }

    private increaseQualityBackStage(sum: number) {
        this.item.quality = Math.min(50, this.item.quality + sum)
    }
}