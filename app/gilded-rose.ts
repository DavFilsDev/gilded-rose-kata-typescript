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
  items: Array<Item>;

  private static readonly AGED_BRIE = 'Aged Brie';
  private static readonly SULFURAS = 'Sulfuras, Hand of Ragnaros';
  private static readonly BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
  private static readonly MAX_QUALITY = 50;
  private static readonly MIN_QUALITY = 0;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (let i = 0; i < this.items.length; i++) {
      this.updateItem(this.items[i]);
    }

    return this.items;
  }

  private updateItem(item: Item): void {
    if (item.name === GildedRose.SULFURAS) {
      return;
    }

    this.updateQualityForItem(item);
    item.sellIn = item.sellIn - 1;
    this.updateQualityAfterSellIn(item);
  }

  private updateQualityForItem(item: Item): void {
    if (item.name === GildedRose.AGED_BRIE) {
      this.increaseQuality(item);
      return;
    }

    if (item.name === GildedRose.BACKSTAGE_PASSES) {
      this.increaseQuality(item);
      if (item.sellIn < 11) {
        this.increaseQuality(item);
      }
      if (item.sellIn < 6) {
        this.increaseQuality(item);
      }
      return;
    }

    this.decreaseQuality(item);
  }

  private updateQualityAfterSellIn(item: Item): void {
    if (item.sellIn >= 0) {
      return;
    }

    if (item.name === GildedRose.AGED_BRIE) {
      this.increaseQuality(item);
      return;
    }

    if (item.name === GildedRose.BACKSTAGE_PASSES) {
      item.quality = GildedRose.MIN_QUALITY;
      return;
    }

    this.decreaseQuality(item);
  }

  private increaseQuality(item: Item): void {
    if (item.quality < GildedRose.MAX_QUALITY) {
      item.quality = item.quality + 1;
    }
  }

  private decreaseQuality(item: Item): void {
    if (item.quality > GildedRose.MIN_QUALITY) {
      item.quality = item.quality - 1;
    }
  }
}
