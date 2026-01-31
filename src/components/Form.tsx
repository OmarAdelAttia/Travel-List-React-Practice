import { useState } from 'react';
import type { PackingItem } from '../models/items';

export function Form({ onAddItems }: { onAddItems: (item: PackingItem) => void }) {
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
    const newItem: PackingItem = {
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
      <h3>What do you need for you 😍 🛫 trip?</h3>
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
