"use client";
import { useState } from "react";

export default function ArchivesPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([
    {
      type: "article",
      title: "Usage médicinal du Neem",
      description: "Infusion des feuilles de Neem pour renforcer l’immunité.",
      image: "/archives/neem.jpg",
    },
    {
      type: "video",
      title: "Préparation ancestrale du gingembre",
      description: "Vidéo démonstrative sur l’utilisation du gingembre.",
      image: "/archives/ginger-video.jpg",
    },
    {
      type: "image",
      title: "Plante Moringa",
      description: "Illustration botanique du Moringa.",
      image: "/archives/moringa.jpg",
    },
  ]);

  const handleSearch = (e) => {
    e.preventDefault();
    // Ici tu pourras ajouter la logique pour filtrer les résultats
    alert(`Recherche lancée pour : ${query}`);
  };

  return (
    <section className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-green-700 mb-6">
        Archives de médecine traditionnelle
      </h1>

      {/* Barre de recherche */}
      <form onSubmit={handleSearch} className="mb-8 flex gap-4">
        <input
          type="text"
          placeholder="Rechercher un article, un médicament, une vidéo..."
          className="flex-1 text-black border border-black rounded p-2"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          type="submit"
          className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800"
        >
          Rechercher
        </button>
      </form>

      {/* Liste des résultats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {results.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg overflow-hidden border border-gray-200"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <span className="text-sm text-gray-500 uppercase">
                {item.type}
              </span>
              <h2 className="text-lg font-semibold text-green-800 mt-2">
                {item.title}
              </h2>
              <p className="text-gray-600 text-sm mt-1">{item.description}</p>
              <button className="mt-3 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">
                Consulter
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
