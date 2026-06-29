import { Item, GildedRose } from '@/gilded-rose';

describe('Gilded Rose', () => {
  describe('any item', () => {
    it('should foo', () => {
      const gildedRose = new GildedRose([new Item('foo', 0, 0)]);
      const items = gildedRose.updateQuality();
      expect(items[0].name).toBe('foo');

      expect(items[0].sellIn).toBe(-1);
      expect(items[0].quality).toBe(0);
    });
    //quality nao pode ser < 0
    //
    it('should quality -2 when sellin < 0', () => {
      const gildedRose = new GildedRose([new Item('foo', 0, 9)]);
      const items = gildedRose.updateQuality();

      expect(items[0].sellIn).toBe(-1);
      expect(items[0].quality).toBe(7);
    });

    it('should quality -1 and sellin -1 when sellin >= 0', () => {
      const gildedRose = new GildedRose([new Item('foo', 10, 9)]);
      const items = gildedRose.updateQuality();

      expect(items[0].sellIn).toBe(9);
      expect(items[0].quality).toBe(8);
    });
  })

  describe('Aged Brie', () => {
    it('should quality +1 when sellin >= 0', () => {
      const gildedRose = new GildedRose([new Item('Aged Brie', 10, 20)]);
      const items = gildedRose.updateQuality();

      expect(items[0].sellIn).toBe(9);
      expect(items[0].quality).toBe(21);
    });

    it('should quality +2 when sellin < 0', () => {
      const gildedRose = new GildedRose([new Item('Aged Brie', 0, 10)]);
      const items = gildedRose.updateQuality();

      expect(items[0].sellIn).toBe(-1);
      expect(items[0].quality).toBe(12);
    })
  });

  describe('Sulfuras', () => {
    it('should quality always 80 and do not need sellin', () => {
      const gildedRose = new GildedRose([new Item('Sulfuras, Hand of Ragnaros', 10, 80)]);
      const items = gildedRose.updateQuality();

      expect(items[0].sellIn).toBe(10);
      expect(items[0].quality).toBe(80);
    });
  });


  describe('Backstage passes to a TAFKAL80ETC concert', () => {
    it('when sellIn > 10 should quality +1 and sellin -1', () => {
      const gildedRose = new GildedRose([new Item('Backstage passes to a TAFKAL80ETC concert', 16, 30)]);
      const items = gildedRose.updateQuality();

      expect(items[0].sellIn).toBe(15);
      expect(items[0].quality).toBe(31);
    });

    it('when sellin =< 10 should quality +2 and sellin -1', () => {
      const gildedRose = new GildedRose([new Item('Backstage passes to a TAFKAL80ETC concert', 8, 20)]);
      const items = gildedRose.updateQuality();

      expect(items[0].sellIn).toBe(7);
      expect(items[0].quality).toBe(22);
    });

    it('when sellin =< 5 should quality +3 and sellin -1', () => {
      const gildedRose = new GildedRose([new Item('Backstage passes to a TAFKAL80ETC concert', 5, 20)]);
      const items = gildedRose.updateQuality();

      expect(items[0].sellIn).toBe(4);
      expect(items[0].quality).toBe(23);
    });

    it('when sellin < 0 should quality be 0', () => {
      const gildedRose = new GildedRose([new Item('Backstage passes to a TAFKAL80ETC concert', -1, 26)]);
      const items = gildedRose.updateQuality();

      expect(items[0].sellIn).toBe(-2);
      expect(items[0].quality).toBe(0);
    });
  });

  describe('Conjured', () => {
    it('Conjured should quality -2', () => {
      const gildedRose = new GildedRose([new Item('Conjured', 10, 30)]);
      const items = gildedRose.updateQuality();

      expect(items[0].sellIn).toBe(9);
      expect(items[0].quality).toBe(29);
    });
  });

  // se a sellin tiver passado entao quality -2
  //quality nao pode ser negativa
  //Aged Brie qualidade +1 enquanto envelhece
  //quality de um item nao pode ser > 50
  //Sulfuras item lendario, nao precisa sellin e quality sempre 80 nao diminui
  //Backstage Passes aumenta quality a medida que sellin se aproxima
  //sellin < 10 entao quality +2
  //sellin < 5 entao quality +3
  //quality é 0 quando sellin tiver passado
  //conjured diminui quality 2x mais rapido


});
