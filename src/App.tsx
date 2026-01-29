import { useState } from 'react';

const initialItems = [
  { id: 1, description: 'Passports', quantity: 2, packed: false },
  { id: 2, description: 'Socks', quantity: 12, packed: true },
  { id: 3, description: 'Charger', quantity: 1, packed: false },
];

interface Item {
  id: number;
  description: string;
  quantity: number;
  packed: boolean;
}

export default function App() {
  return (
    <div className="app">
      <Logo />
      <Form />
      <PackingList />
      <Stats />
    </div>
  );
}

function Logo() {
  return <h1>🌴 Far Away 🧳</h1>;
}

function Form() {
  const [quantity, setQuantity] = useState<number>(1);
  const [description, setDescription] = useState<string>('');

  const submitHandler = (e) => {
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
    console.log(newItem);

    // reset the form
    setQuantity(1);
    setDescription('');
  };

  return (
    <form className="add-form" onSubmit={submitHandler}>
      <h3>What do you need for you 😍 🛫?</h3>
      <select
        name="itemsNumber"
        id="itemsNumber"
        value={quantity}
        onChange={(e: React.ChangeEvent<HTMLSelectElement, HTMLSelectElement>) =>
          setQuantity(Number(e.target.value))
        }
      >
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
        onChange={(e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) =>
          setDescription(e.target.value)
        }
      />
      {/* recheck the description before adding */}
      <button disabled={!description}>Add</button>
    </form>
  );
}

function PackingList() {
  return (
    <div className="list">
      <ul>
        {
          /* List items will go here */
          initialItems.map((initialItem: Item) => (
            <Item item={initialItem} key={initialItem.id} />
          ))
        }
      </ul>
    </div>
  );
}

function Item({ item }: { item: Item }) {
  return (
    <li>
      <input type="checkbox" />
      <span className={item.packed ? 'item-packed' : ''}>
        {item.quantity} {item.description}
      </span>
      <button>❌</button>
    </li>
  );
}

function Stats() {
  return (
    <footer className="stats">
      <em>🧳 You have X items on your list, and you already packed X (X%)</em>
    </footer>
  );
}
