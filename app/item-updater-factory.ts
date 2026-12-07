import { Item } from './item';
import { ItemUpdater } from './item-updater';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { DegradingItemUpdater } from './degrading-item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

export class ItemUpdaterFactory {
  private static readonly AGED_BRIE = 'Aged Brie';
  private static readonly SULFURAS = 'Sulfuras, Hand of Ragnaros';
  private static readonly BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
  private static readonly CONJURED_PREFIX = 'Conjured';

  private updatersByName: Map<string, ItemUpdater> = new Map();

  constructor() {
    this.updatersByName.set(ItemUpdaterFactory.AGED_BRIE, new AgedBrieUpdater());
    this.updatersByName.set(ItemUpdaterFactory.SULFURAS, new SulfurasUpdater());
    this.updatersByName.set(ItemUpdaterFactory.BACKSTAGE_PASSES, new BackstagePassUpdater());
  }

  updaterFor(item: Item): ItemUpdater {
    const updater = this.updatersByName.get(item.name);
    if (updater) {
      return updater;
    }
    if (item.name.startsWith(ItemUpdaterFactory.CONJURED_PREFIX)) {
      return new DegradingItemUpdater(2);
    }
    return new DegradingItemUpdater(1);
  }
}
