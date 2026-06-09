import { useState } from "react";
import Filter from "./Filter";
import ItemList from "./ItemList";
import ItemForm from "./ItemForm";
import "./App.css";

const initialItems = [
  { id: 1, name: "Apples", category: "Produce" },
  { id: 2, name: "Milk", category: "Dairy" },
  { id: 3, name: "Bread", category: "Bakery" },
  { id: 4, name: "Eggs", category: "Dairy" },
];

function App() {
  const [items, setItems] = useState(initialItems);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  function handleAddItem(newItem) {
    setItems([...items, newItem]);
  }

  const displayedItems = items.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">
      <h1>Shopping List 🛒</h1>

      <Filter
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <ItemForm onItemFormSubmit={handleAddItem} />

      <ItemList items={displayedItems} />
    </div>
  );
}

export default App;