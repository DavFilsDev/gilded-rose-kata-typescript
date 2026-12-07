import { Item } from './item';
import { BaseItemUpdater } from './base-item-updater';

export class DegradingItemUpdater extends BaseItemUpdater {
  constructor(private dailyRate: number) {
    super();
  }

  protected updateQualityForTheDay(item: Item): void {
    this.decreaseQuality(item, this.dailyRate);
  }

  protected updateQualityOnceExpired(item: Item): void {
    this.decreaseQuality(item, this.dailyRate);
  }
}
