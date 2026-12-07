import { Item } from './item';
import { ItemUpdater } from './item-updater';

export abstract class BaseItemUpdater implements ItemUpdater {
  protected static readonly MIN_QUALITY = 0;
  protected static readonly MAX_QUALITY = 50;

  update(item: Item): void {
    this.updateQualityForTheDay(item);
    item.sellIn = item.sellIn - 1;

    if (this.isExpired(item)) {
      this.updateQualityOnceExpired(item);
    }
  }

  protected abstract updateQualityForTheDay(item: Item): void;

  protected abstract updateQualityOnceExpired(item: Item): void;

  protected increaseQuality(item: Item): void {
    if (item.quality < BaseItemUpdater.MAX_QUALITY) {
      item.quality = item.quality + 1;
    }
  }

  protected decreaseQuality(item: Item, amount: number): void {
    if (item.quality > BaseItemUpdater.MIN_QUALITY) {
      item.quality = Math.max(BaseItemUpdater.MIN_QUALITY, item.quality - amount);
    }
  }

  protected resetQuality(item: Item): void {
    item.quality = BaseItemUpdater.MIN_QUALITY;
  }

  private isExpired(item: Item): boolean {
    return item.sellIn < 0;
  }
}
