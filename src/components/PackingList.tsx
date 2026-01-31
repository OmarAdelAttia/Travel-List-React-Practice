import { useState } from 'react';
import type { PackingItem } from '../models/items';
import { Item } from './Item';

export function PackingList({
  items,
  onDeleteItem,
  onPackedItem,
}: {
  items: PackingItem[];
  onDeleteItem: (id: number) => void;
  onPackedItem: (id: number) => void;
}) {
  const [sortBy, setSortBy] = useState<string>('input');

  const sortByHandler = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    setSortBy(e.target.value);
  };

  const sortedItems = [...items];
  if (sortBy === 'description')
    sortedItems.sort((a, b) => a.description.localeCompare(b.description));
  else if (sortBy === 'packed') sortedItems.sort((a, b) => Number(a.packed) - Number(b.packed));

  const clearHandler = (): void => {
    if (window.confirm('Are you sure you want to clear the list?')) {
      items.forEach((item) => onDeleteItem(item.id));
    }
  };

  const unpackHandler = (): void => {
    items.forEach((item) => {
      if (item.packed) onPackedItem(item.id);
    });
  };

  return (
    <div className="list">
      <ul>
        {sortedItems.map((oldItem: PackingItem) => (
          <Item
            item={oldItem}
            key={oldItem.id}
            onDeleteItem={onDeleteItem}
            onPackedItem={onPackedItem}
          />
        ))}
      </ul>

      <div className="actions">
        <select
          name="sort"
          id="sort"
          value={sortBy}
          onChange={sortByHandler}
          disabled={items.length === 0}
        >
          <option value="input">Sort by input order</option>
          <option value="description">Sort by description</option>
          <option value="packed">Sort by packed status</option>
        </select>
        <button type="button" onClick={clearHandler} disabled={items.length === 0}>
          Clear List
        </button>
        <button
          type="button"
          onClick={unpackHandler}
          disabled={items.every((item) => !item.packed)}
        >
          Mark All as Unpacked
        </button>
      </div>
    </div>
  );
}
