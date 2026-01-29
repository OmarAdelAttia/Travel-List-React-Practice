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
  return (
    <div className="add-form">
      <h3>What do you need for you 😍 🛫?</h3>
    </div>
  );
}

function PackingList() {
  return (
    <div className="list">
      <ul>
        {
          /* List items will go here */
          initialItems.map((initialItem: Item) => (
            <Item item={initialItem} />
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
