import { useState } from 'react';
import type { PackingItem } from './models/items';
import { Logo } from './components/Logo';
import { Form } from './components/Form';
import { PackingList } from './components/PackingList';
import { Stats } from './components/Stats';

export default function App() {
  const [items, setItems] = useState<PackingItem[]>([]);

  const handleAddItem = (item: PackingItem) => {
    setItems((prevItems) => [...prevItems, item]);
  };

  const handleDeleteItem = (id: number) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const handlePackedItem = (id: number) => {
    setItems((prevItems) =>
      prevItems.map((item) => (item.id === id ? { ...item, packed: !item.packed } : item))
    );
  };

  const totalItems = items.length;
  const packedItems = items.filter((item) => item.packed).length;

  return (
    <div className="app">
      <Logo />
      <Form onAddItems={handleAddItem} />
      <PackingList items={items} onDeleteItem={handleDeleteItem} onPackedItem={handlePackedItem} />
      <Stats itemsNum={totalItems} packedItemsNum={packedItems} />
    </div>
  );
}
