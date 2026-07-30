"use client";
import { useState } from "react";

export default function AdminsPage() {
  const [admins, setAdmins] = useState([
    { id: 1, name: "Jean Dupont", email: "jean@socaphy.cm" },
    { id: 2, name: "Marie Claire", email: "marie@socaphy.cm" },
    { id: 3, name: "Paul Nguem", email: "paul@socaphy.cm" },
  ]);

  const removeAdmin = (id) => {
    setAdmins(admins.filter((admin) => admin.id !== id));
    alert("Admin supprimé !");
  };

  const addAdmin = () => {
    const newAdmin = {
      id: admins.length + 1,
      name: "Nouvel Admin",
      email: "nouvel@socaphy.cm",
    };
    setAdmins([...admins, newAdmin]);
    alert("Nouvel admin ajouté !");
  };

  const saveChanges = () => {
    alert("Modifications sauvegardées !");
    // Ici tu pourras connecter à ton API pour persister les données
  };

  return (
    <section className="p-8 bg-gray-50 text-black min-h-screen">
      <h1 className="text-3xl font-bold text-green-700 mb-6">
        Gestion des Administrateurs SOCAphy
      </h1>

      {/* Tableau des admins */}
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
          {admins.map((admin) => (
            <tr key={admin.id} className="border-b">
              <td className="py-2 px-4">{admin.id}</td>
              <td className="py-2 px-4">{admin.name}</td>
              <td className="py-2 px-4">{admin.email}</td>
              <td className="py-2 px-4 text-center">
                <button
                  onClick={() => removeAdmin(admin.id)}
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

      {/* Boutons globaux */}
      <div className="mt-6 flex gap-4">
        <button
          onClick={addAdmin}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Ajouter un admin
        </button>
        <button
          onClick={saveChanges}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Sauvegarder les modifications
        </button>
      </div>
    </section>
  );
}
