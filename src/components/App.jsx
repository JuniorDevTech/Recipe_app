import { useState } from "react";
import { recette } from "../data/recette";
import Banner from "./Banner";
import RecetteList from "./RecetteList";

export default function App() {
  const [selectedCat, setSelectedCat] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [...new Set(recette.map((r) => r.category))];

  const filteredRecettes = recette.filter((r) => {
    const matchesCategory = selectedCat ? r.category === selectedCat : true;
    const matchesSearch = r.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Banner
        categories={categories}
        selectedCat={selectedCat}
        onSelectCategory={setSelectedCat}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />
      <RecetteList recettes={filteredRecettes} />
    </div>
  );
}
