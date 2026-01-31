import type { PackingItem } from '../models/items';

export function Item({
  item,
  onDeleteItem,
  onPackedItem,
}: {
  item: PackingItem;
  onDeleteItem: (id: number) => void;
  onPackedItem: (id: number) => void;
}) {
  return (
    <li>
      <input type="checkbox" checked={item.packed} onChange={() => onPackedItem(item.id)} />
      <span className={item.packed ? 'item-packed' : ''}>
        {item.quantity} {item.description}
      </span>
      <button type="button" onClick={() => onDeleteItem(item.id)}>
        ❌
      </button>
    </li>
  );
}
