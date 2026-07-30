"use client";

export default function SuperAdminDashboard() {
  const stats = [
    { title: "Articles publiés", value: 120 },
    { title: "Cliniques enregistrées", value: 45 },
    { title: "Praticiens privés", value: 80 },
    { title: "Archives sauvegardées", value: 300 },
    { title: "Membres communauté", value: 500 },
  ];

  return (
    <section className="p-8 bg-gray-50 min-h-screen">
      {/* Titre */}
      <h1 className="text-3xl font-bold text-green-700 mb-8">
        SuperAdmin Dashboard
      </h1>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg p-6 text-center border border-gray-200"
          >
            <h2 className="text-xl font-semibold text-green-800 mb-2">
              {stat.title}
            </h2>
            <p className="text-3xl font-bold text-green-600">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Gestion des modules */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-green-800 mb-4">
            Gestion des Articles
          </h2>
          <p className="text-gray-600 mb-4">
            Valider, supprimer ou mettre en avant les publications des
            utilisateurs.
          </p>
          <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
            Gérer les articles
          </button>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-green-800 mb-4">
            Gestion des Cliniques
          </h2>
          <p className="text-gray-600 mb-4">
            Superviser les cliniques traditionnelles et leurs produits.
          </p>
          <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
            Gérer les cliniques
          </button>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-green-800 mb-4">
            Gestion des Praticiens
          </h2>
          <p className="text-gray-600 mb-4">
            Encadrer les praticiens privés et leurs contributions.
          </p>
          <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
            Gérer les praticiens
          </button>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-green-800 mb-4">
            Archives & Communauté
          </h2>
          <p className="text-gray-600 mb-4">
            Superviser les archives médicales et les groupes communautaires.
          </p>
          <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
            Gérer les archives
          </button>
        </div>
      </div>
    </section>
  );
}
