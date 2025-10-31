export default function RecetteModal({ recette, onClose }) {
  if (!recette) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-[90%] max-w-xl p-5 relative overflow-y-auto max-h-[85vh] animate-fadeIn">
        {/* Bouton fermer */}
        <h2 className="text-xl font-bold text-gray-900 mb-1">{recette.name}</h2>
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl font-bold transition"
        >
          ✕
        </button>

        {/* Image */}
        <div className="mb-4 relative">
          <img
            src={recette.image}
            alt={recette.name}
            className="w-full h-48 object-cover rounded-xl shadow-sm"
          />
        </div>

        {/* Titre et infos */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-3 text-gray-500 text-sm mt-1">
            <span className=" bg-[#030213] text-white text-xs font-semibold px-2 py-0.5 rounded-full shadow">
              {recette.category}
            </span>
            <span>⏱ {recette.time}</span>
            <span>🟢 {recette.difficulty}</span>
            <span>👥 {recette.servings} personnes</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-700 text-sm leading-relaxed mb-5">
          {recette.description}
        </p>

        {/* Ingrédients */}
        <div className="mb-5">
          <h3 className="font-semibold text-base text-gray-800 mb-2">
            🧂 Ingrédients
          </h3>
          <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
            {recette.ingredients.map((ing, idx) => (
              <li key={idx}>{ing}</li>
            ))}
          </ul>
        </div>

        {/* Instructions */}
        <div>
          <h3 className="font-semibold text-base text-gray-800 mb-2">
            👨‍🍳 Préparation
          </h3>
          <ol className="list-decimal list-inside text-gray-700 text-sm space-y-1">
            {recette.instructions.map((step, idx) => (
              <li key={idx} className="mb-1">
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
