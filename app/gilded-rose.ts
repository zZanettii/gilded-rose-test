import { updateLanguageServiceSourceFile } from "typescript";
import { AgedBrie } from "./aged-brie";
import { Backstage } from "./backstage";
import { Conjured } from "./conjured";
import { Default } from "./default";
import { Sulfuras } from "./sulfuras";

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  items: Item[];

  constructor(items = [] as Item[]) {
    this.items = items;
  }

  updateQuality() {
    for (let i = 0; i < this.items.length; i++) {
      switch (this.items[i].name) {
        case 'Aged Brie':
          new AgedBrie(this.items[i]).updateAgedBrie();
          this.items[i].sellIn -= 1
          break;

        case 'Sulfuras, Hand of Ragnaros':
          new Sulfuras(this.items[i]).updateSulfuras();
          break;

        case 'Backstage passes to a TAFKAL80ETC concert':
          new Backstage(this.items[i]).updateBackStage();
          this.items[i].sellIn -= 1
          break;

        case 'Conjured Mana Cake':
          new Conjured(this.items[i]).updateConjured();
          this.items[i].sellIn -= 1
          break;

        default:
          new Default(this.items[i]).updateDefaultItem();
          this.items[i].sellIn -= 1
          break;
      }

    }

    return this.items;
  }
}
