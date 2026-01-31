import { useState } from 'react';

interface Item {
  id: number;
  description: string;
  quantity: number;
  packed: boolean;
}

export default function App() {
  const [items, setItems] = useState<Item[]>([]);

  const handleAddItem = (item: Item) => {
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
      <PackingList
        oldItems={items}
        onDeleteItem={handleDeleteItem}
        onPackedItem={handlePackedItem}
      />
      <Stats itemsNum={totalItems} packedItemsNum={packedItems} />
    </div>
  );
}

function Logo() {
  return <h1>🌴 Far Away 🧳</h1>;
}

function Form({ onAddItems }: { onAddItems: (item: Item) => void }) {
  const [quantity, setQuantity] = useState<number>(1);
  const [description, setDescription] = useState<string>('');

  const quantityHandler = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    setQuantity(Number(e.target.value));
  };

  const descriptionHandler = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setDescription(e.target.value);
  };

  const submitHandler = (e: React.FormEvent<HTMLFormElement>): void => {
    // prevent the default behavior of form submission
    e.preventDefault();

    // check the description before adding
    if (!description) return;

    // create new item
    const newItem: Item = {
      id: Date.now(),
      description,
      quantity,
      packed: false,
    };
    onAddItems(newItem);

    // reset the form
    setQuantity(1);
    setDescription('');
  };

  return (
    <form className="add-form" onSubmit={submitHandler}>
      <h3>What do you need for you 😍 🛫?</h3>
      <select name="itemsNumber" id="itemsNumber" value={quantity} onChange={quantityHandler}>
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
          <option value={num} key={num}>
            {num}
          </option>
        ))}
      </select>
      <input
        type="text"
        name="itemDescription"
        id="itemDescription"
        placeholder="Item..."
        value={description}
        onChange={descriptionHandler}
      />
      {/* recheck the description before adding */}
      <button disabled={!description}>Add</button>
    </form>
  );
}

function PackingList({
  oldItems,
  onDeleteItem,
  onPackedItem,
}: {
  oldItems: Item[];
  onDeleteItem: (id: number) => void;
  onPackedItem: (id: number) => void;
}) {
  return (
    <div className="list">
      <ul>
        {
          /* List items will go here */
          oldItems.map((oldItem: Item) => (
            <Item
              item={oldItem}
              key={oldItem.id}
              onDeleteItem={onDeleteItem}
              onPackedItem={onPackedItem}
            />
          ))
        }
      </ul>
    </div>
  );
}

function Item({
  item,
  onDeleteItem,
  onPackedItem,
}: {
  item: Item;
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

function Stats({ itemsNum, packedItemsNum }: { itemsNum: number; packedItemsNum: number }) {
  const packedPercentage = itemsNum === 0 ? 0 : Math.round((packedItemsNum / itemsNum) * 100);

  if (itemsNum === 0)
    return (
      <footer className="stats">
        <em>Start adding some items to your packing list 🚀</em>
      </footer>
    );

  return (
    <footer className="stats">
      <em>
        {packedPercentage === 100
          ? 'You are ready to go! 🛫'
          : `🧳 You have ${itemsNum} items on your list, and you already packed ${packedItemsNum} (${packedPercentage}%)`}
      </em>
    </footer>
  );
}
