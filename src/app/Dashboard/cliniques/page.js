"use client";
import { useState } from "react";

export default function CliniquesPage() {
  const [cliniques, setCliniques] = useState([
    { id: 1, name: "Clinique du Neem", email: "neem@clinique.cm" },
    { id: 2, name: "Centre Gingembre", email: "gingembre@clinique.cm" },
  ]);

  const removeClinique = (id) => {
    setCliniques(cliniques.filter((c) => c.id !== id));
    alert("Clinique supprimée !");
  };

  const addClinique = () => {
    const newClinique = {
      id: cliniques.length + 1,
      name: "Nouvelle Clinique",
      email: "nouvelle@clinique.cm",
    };
    setCliniques([...cliniques, newClinique]);
    alert("Nouvelle clinique ajoutée !");
  };

  return (
    <section className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-green-700 mb-6">
        Gestion des Cliniques Traditionnelles
      </h1>

      <table className="w-full bg-white shadow-md rounded-lg overflow-hidden border border-gray-200">
        <thead className="bg-green-700 text-white">
          <tr>
            <th className="py-3 px-4 text-left">ID</th>
            <th className="py-3 px-4 text-left">Nom</th>
            <th className="py-3 px-4 text-left">Email</th>
            <th className="py-3 px-4 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {cliniques.map((c) => (
            <tr key={c.id} className="border-b">
              <td className="py-2 px-4">{c.id}</td>
              <td className="py-2 px-4">{c.name}</td>
              <td className="py-2 px-4">{c.email}</td>
              <td className="py-2 px-4 text-center">
                <button
                  onClick={() => removeClinique(c.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 mr-2"
                >
                  Supprimer
                </button>
                <button className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 mr-2">
                  Modifier
                </button>
                <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
                  Sauvegarder
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-6">
        <button
          onClick={addClinique}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Ajouter une clinique
        </button>
      </div>
    </section>
  );
}
