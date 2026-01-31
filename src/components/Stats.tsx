export function Stats({ itemsNum, packedItemsNum }: { itemsNum: number; packedItemsNum: number }) {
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
