import chefImg from "../assets/chef.png";

export default function Banner({
  categories,
  selectedCat,
  onSelectCategory,
  searchTerm,
  onSearchChange,
}) {
  return (
    <nav className="bg-white p-6 shadow-sm">
      <div className="max-w-7xl mx-auto">
        {/* Logo et titre */}
        <div className="flex items-center gap-3 mb-4">
          <img src={chefImg} alt="Chef" className="w-8 h-8" />
          <h1 className="text-lg font-medium text-gray-800">Mes Recettes</h1>
        </div>

        {/* Barre de recherche */}
        <div className="flex items-center bg-gray-100 rounded-lg p-3 mb-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-gray-400 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-4.35-4.35M10 18a8 8 0 100-16 8 8 0 000 16z"
            />
          </svg>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Rechercher une recette..."
            className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400"
          />
        </div>

        {/* Catégories */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onSelectCategory(null)}
            className={`px-4 py-2 border rounded-lg ${
              selectedCat === null
                ? "bg-[#030213] text-white border-blue-500"
                : "bg-white text-gray-700 hover:bg-gray-50"
            } `}
          >
            Toutes
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`px-4 py-2 bg-[#030213] border rounded-lg ${
                selectedCat === cat
                  ? "bg-blue-500 text-white border-blue-500"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
