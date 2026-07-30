export default function ArticlesPage() {
  // Exemple de données simulées (à remplacer par une API ou une DB)
  const articles = [
    {
      title: "Usage médicinal du Neem",
      email: "tradipraticien@example.com",
      ingredient: "Feuilles de Neem",
      advantages: "Renforce le système immunitaire, lutte contre les infections.",
      sideEffects: "Peut provoquer des irritations gastriques en cas de surdosage.",
      region: "Nord Cameroun – Peulh",
      usage: "Infusion des feuilles, boire une tasse matin et soir.",
      precautions: "Ne pas utiliser chez la femme enceinte.",
    },
    {
      title: "Traitement ancestral au gingembre",
      email: "clinique@example.com",
      ingredient: "Racine de gingembre",
      advantages: "Anti-inflammatoire, améliore la digestion.",
      sideEffects: "Peut causer des brûlures d’estomac.",
      region: "Centre Cameroun – Béti",
      usage: "Mâcher un petit morceau frais ou infusion.",
      precautions: "Limiter la consommation chez les personnes hypertendues.",
    },
  ];

  return (
    <section className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-green-700 mb-8">
        Articles de médecine traditionnelle
      </h1>

      <div className="space-y-8">
        {articles.map((article, index) => (
          <article
            key={index}
            className="bg-white text-gray-800 shadow-md rounded-lg p-6 border border-gray-200"
          >
            <h2 className="text-2xl font-semibold text-green-800 mb-4">
              {article.title}
            </h2>
            <p className="text-sm  mb-2">
              Publié par : {article.email}
            </p>
            <p>
              <strong>Ingrédient :</strong> {article.ingredient}
            </p>
            <p>
              <strong>Avantages :</strong> {article.advantages}
            </p>
            <p>
              <strong>Effets secondaires :</strong> {article.sideEffects}
            </p>
            <p>
              <strong>Région d’origine :</strong> {article.region}
            </p>
            <p>
              <strong>Mode d’utilisation :</strong> {article.usage}
            </p>
            <p>
              <strong>Précautions :</strong> {article.precautions}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
