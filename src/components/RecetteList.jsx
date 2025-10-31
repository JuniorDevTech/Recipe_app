import { useState } from "react";
import RecetteModal from "./RecetteModal";

export default function RecetteList({ recettes = [] }) {
  const [selectedRecette, setSelectedRecette] = useState(null);

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-lg font-semibold text-gray-700 mb-6">
        {recettes.length} recette{recettes.length !== 1 ? "s" : ""} trouvée
        {recettes.length !== 1 ? "s" : ""}
      </h2>

      {recettes.length === 0 ? (
        <span className="flex justify-center">
          Aucune recette ne correspond à votre recherche.
        </span>
      ) : (
        <div className="flex flex-wrap justify-center gap-6">
          {recettes.map((r) => (
            <div
              key={r.id}
              onClick={() => setSelectedRecette(r)} // <-- ici on ouvre la modal
              className="max-w-sm bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg hover:scale-[1.02] transition-transform duration-300 cursor-pointer"
            >
              <div className="relative">
                <img
                  className="w-full h-56 object-cover"
                  src={r.image}
                  alt={r.name}
                />
                <span className="absolute top-2 right-2 bg-white/90 text-gray-700 text-xs font-medium px-3 py-1 rounded-full">
                  {r.category}
                </span>
              </div>

              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  {r.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {r.description}
                </p>
                <div className="flex items-center justify-between text-gray-500 text-sm">
                  <span className="flex items-center gap-1">⏱ {r.time}</span>
                  <span className="flex items-center gap-1">
                    🟢 {r.difficulty}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {selectedRecette && (
        <RecetteModal
          recette={selectedRecette}
          onClose={() => setSelectedRecette(null)}
        />
      )}
    </main>
  );
}
