import { Item, GildedRose } from '@/gilded-rose';

describe('Gilded Rose', () => {
  const AGED_BRIE = 'Aged Brie';
  const SULFURAS = 'Sulfuras, Hand of Ragnaros';
  const BACKSTAGE = 'Backstage passes to a TAFKAL80ETC concert';
  const CONJURED = 'Conjured Mana Cake';
  const NORMAL = '+5 Dexterity Vest';

  function updateOnce(name: string, sellIn: number, quality: number): Item {
    const item = new Item(name, sellIn, quality);
    const app = new GildedRose([item]);
    app.updateQuality();
    return item;
  }

  function assertState(item: Item, expectedSellIn: number, expectedQuality: number): void {
    expect(item.sellIn).toBe(expectedSellIn);
    expect(item.quality).toBe(expectedQuality);
  }

  // Normal
  it('normal item loses one quality and one sellIn per day', () => {
    assertState(updateOnce(NORMAL, 10, 20), 9, 19);
  });

  it('normal item loses two quality once past sell by date', () => {
    assertState(updateOnce(NORMAL, 0, 20), -1, 18);
  });

  it('normal item keeps degrading twice as fast when already expired', () => {
    assertState(updateOnce(NORMAL, -5, 20), -6, 18);
  });

  it('normal item quality is never negative', () => {
    assertState(updateOnce(NORMAL, 5, 0), 4, 0);
  });

  it('expired normal item quality is never negative', () => {
    assertState(updateOnce(NORMAL, 0, 1), -1, 0);
    assertState(updateOnce(NORMAL, -1, 0), -2, 0);
  });

  // Aged Brie
  it('aged brie gains one quality per day', () => {
    assertState(updateOnce(AGED_BRIE, 5, 10), 4, 11);
  });

  it('aged brie gains two quality once past sell by date', () => {
    assertState(updateOnce(AGED_BRIE, 0, 10), -1, 12);
  });

  it('aged brie quality never exceeds fifty', () => {
    assertState(updateOnce(AGED_BRIE, 5, 50), 4, 50);
  });

  it('expired aged brie quality never exceeds fifty', () => {
    assertState(updateOnce(AGED_BRIE, 0, 49), -1, 50);
    assertState(updateOnce(AGED_BRIE, -1, 50), -2, 50);
  });

  // Sulfuras
  it('sulfuras never changes', () => {
    assertState(updateOnce(SULFURAS, 0, 80), 0, 80);
  });

  it('sulfuras never changes even with negative sellIn', () => {
    assertState(updateOnce(SULFURAS, -1, 80), -1, 80);
  });

  // Backstage
  it('backstage pass gains one quality when more than ten days left', () => {
    assertState(updateOnce(BACKSTAGE, 15, 20), 14, 21);
    assertState(updateOnce(BACKSTAGE, 11, 20), 10, 21);
  });

  it('backstage pass gains two quality when ten days or less', () => {
    assertState(updateOnce(BACKSTAGE, 10, 20), 9, 22);
    assertState(updateOnce(BACKSTAGE, 6, 20), 5, 22);
  });

  it('backstage pass gains three quality when five days or less', () => {
    assertState(updateOnce(BACKSTAGE, 5, 20), 4, 23);
    assertState(updateOnce(BACKSTAGE, 1, 20), 0, 23);
  });

  it('backstage pass drops to zero after the concert', () => {
    assertState(updateOnce(BACKSTAGE, 0, 20), -1, 0);
    assertState(updateOnce(BACKSTAGE, -1, 20), -2, 0);
  });

  it('backstage pass quality never exceeds fifty', () => {
    assertState(updateOnce(BACKSTAGE, 15, 50), 14, 50);
    assertState(updateOnce(BACKSTAGE, 10, 49), 9, 50);
    assertState(updateOnce(BACKSTAGE, 5, 48), 4, 50);
  });

  // Conjured
  it('conjured item loses two quality per day', () => {
    assertState(updateOnce(CONJURED, 10, 20), 9, 18);
  });

  it('conjured item loses four quality once past sell by date', () => {
    assertState(updateOnce(CONJURED, 0, 20), -1, 16);
    assertState(updateOnce(CONJURED, -3, 20), -4, 16);
  });

  it('conjured item quality is never negative', () => {
    assertState(updateOnce(CONJURED, 5, 1), 4, 0);
    assertState(updateOnce(CONJURED, 5, 0), 4, 0);
    assertState(updateOnce(CONJURED, 0, 3), -1, 0);
  });

  it('any item whose name starts with Conjured is conjured', () => {
    assertState(updateOnce('Conjured Elixir of the Mongoose', 5, 10), 4, 8);
  });

  it('each item of the inventory is updated independently', () => {
    const items = [
      new Item(NORMAL, 10, 20),
      new Item(AGED_BRIE, 2, 0),
      new Item(SULFURAS, 0, 80),
    ];
    const app = new GildedRose(items);
    app.updateQuality();
    assertState(items[0], 9, 19);
    assertState(items[1], 1, 1);
    assertState(items[2], 0, 80);
  });

  it('normal item degrades over several days across the sell by date', () => {
    const item = new Item(NORMAL, 2, 10);
    const app = new GildedRose([item]);
    app.updateQuality(); // 1,9
    app.updateQuality(); // 0,8
    assertState(item, 0, 8);
    app.updateQuality(); // -1,6
    assertState(item, -1, 6);
  });

  it('empty inventory is supported', () => {
    const app = new GildedRose([]);
    app.updateQuality();
    expect(true).toBe(true);
  });

  it('null inventory is rejected at construction', () => {
    expect(() => new GildedRose(null as any)).toThrow();
  });

  it('null item is rejected', () => {
    const app = new GildedRose([null as any]);
    expect(() => app.updateQuality()).toThrow();
  });

  it('item without name is rejected', () => {
    const app = new GildedRose([new Item(null as any, 5, 10)]);
    expect(() => app.updateQuality()).toThrow();
  });
});
