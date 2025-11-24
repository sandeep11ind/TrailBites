import { ShoppingList } from "../ShoppingList";

export default function ShoppingListExample() {
  const items = [
    { id: "1", name: "Rolled Oats", quantity: "2 cups", category: "Grains" },
    { id: "2", name: "Dried Berries", quantity: "1 cup", category: "Snacks" },
    { id: "3", name: "Almond Butter", quantity: "1 jar", category: "Condiments" },
    { id: "4", name: "Whole Wheat Tortillas", quantity: "1 pack", category: "Grains" },
    { id: "5", name: "Trail Mix", quantity: "2 lbs", category: "Snacks" },
    { id: "6", name: "Pasta", quantity: "1 lb", category: "Grains" },
    { id: "7", name: "Dehydrated Vegetables", quantity: "2 cups", category: "Produce" },
    { id: "8", name: "Parmesan Cheese", quantity: "4 oz", category: "Proteins" },
    { id: "9", name: "Beef Jerky", quantity: "8 oz", category: "Proteins" },
    { id: "10", name: "Olive Oil", quantity: "1 bottle", category: "Condiments" },
  ];

  return (
    <div className="p-6">
      <ShoppingList items={items} />
    </div>
  );
}
