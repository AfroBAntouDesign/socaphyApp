"use client";

export default function CommunityPage() {
  const groups = [
    {
      name: "SOCAphy Membres",
      description: "Espace réservé aux membres officiels de la Société Camerounaise de Phytothérapie.",
      image: "/community/socaphy.jpg",
      members: 120,
    },
    {
      name: "Cliniques Traditionnelles",
      description: "Regroupement des cliniques certifiées pour partager leurs pratiques et produits.",
      image: "/community/clinics.jpg",
      members: 85,
    },
    {
      name: "Praticiens Privés",
      description: "Communauté des tradipraticiens indépendants qui publient leurs savoirs ancestraux.",
      image: "/community/praticiens.jpg",
      members: 200,
    },
    {
      name: "Grand Public Passionné",
      description: "Espace ouvert à tous ceux qui veulent découvrir et apprendre la médecine traditionnelle.",
      image: "/community/public.jpg",
      members: 350,
    },
  ];

  return (
    <section className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-green-700 mb-6">
        Communauté SOCAphy
      </h1>
      <p className="mb-8 text-gray-700 max-w-2xl">
        Rejoignez des groupes, échangez vos expériences et contribuez à la
        valorisation de la médecine traditionnelle camerounaise.
      </p>

      {/* Liste des groupes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {groups.map((group, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg overflow-hidden border border-gray-200"
          >
            <img
              src={group.image}
              alt={group.name}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-green-800">
                {group.name}
              </h2>
              <p className="text-gray-600 text-sm mt-2">{group.description}</p>
              <p className="text-sm text-gray-500 mt-1">
                Membres : {group.members}
              </p>
              <div className="mt-3 flex gap-3">
                <button className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">
                  Rejoindre
                </button>
                <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
                  Voir plus
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Section d’échanges */}
      <div className="mt-12 bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold text-green-700 mb-4">
          Discussions récentes
        </h2>
        <ul className="space-y-4">
          <li className="border-b pb-2">
            <strong>Jean (Praticien privé)</strong> : “J’ai testé une nouvelle
            infusion de Moringa pour l’hypertension, résultats encourageants.”
          </li>
          <li className="border-b pb-2">
            <strong>Cliniques Yaoundé</strong> : “Nous lançons un atelier sur
            l’usage du Neem, inscription ouverte.”
          </li>
          <li>
            <strong>SOCAphy Admin</strong> : “Publication scientifique sur les
            effets anti‑inflammatoires du gingembre disponible.”
          </li>
        </ul>
      </div>
    </section>
  );
}
