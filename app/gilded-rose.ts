import { Item } from './item';
import { ItemUpdaterFactory } from './item-updater-factory';

export { Item } from './item';

export class GildedRose {
  items: Array<Item>;
  private updaterFactory = new ItemUpdaterFactory();

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (let i = 0; i < this.items.length; i++) {
      this.updaterFactory.updaterFor(this.items[i]).update(this.items[i]);
    }
    return this.items;
  }
}
