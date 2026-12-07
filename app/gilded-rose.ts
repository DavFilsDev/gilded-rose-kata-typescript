import { Item } from './item';
import { ItemUpdaterFactory } from './item-updater-factory';

export { Item } from './item';

export class GildedRose {
  items: Array<Item>;
  private updaterFactory = new ItemUpdaterFactory();

  constructor(items = [] as Array<Item>) {
    if (items == null) {
      throw new Error('items');
    }
    this.items = items;
  }

  updateQuality() {
    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];
      if (item == null) {
        throw new Error('item');
      }
      if (item.name == null) {
        throw new Error('item name');
      }
      this.updaterFactory.updaterFor(item).update(item);
    }
    return this.items;
  }
}
