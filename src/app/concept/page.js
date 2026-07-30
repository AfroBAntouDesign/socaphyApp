export default function ConceptPage() {
  const modules = [
    { name: "Publication d’articles", description: "Permet à tout utilisateur de publier un article sur une pratique, une plante ou un protocole thérapeutique : origine ethnique, effets secondaires, précautions, résultats et liens santé/finance." },
    { name: "Recherche et achat de traitements", description: "Catalogue de traitements certifiés par des cliniques traditionnelles reconnues ; paiement sécurisé via Mobile Money ou carte." },
    { name: "Annuaire des cliniques", description: "Géolocalisation et fiches détaillées des cliniques traditionnelles camerounaises." },
    { name: "Espace clinique", description: "Interface pour les cliniques : création de compte, gestion de profil, publication de traitements, interaction avec le public." },
    { name: "Archives médicales", description: "Base de données centralisée des pratiques et protocoles ancestraux validés ou en cours d’étude." },
    { name: "Apprentissage libre", description: "Cours gratuits sur les techniques de soins traditionnels, vidéos, fiches plantes, quiz interactifs." },
    { name: "Communauté SOCAphy", description: "Espace d’échange réservé aux membres de la SOCAphy et aux groupes de médecine traditionnelle." },
    { name: "Publication libre", description: "Permet aux utilisateurs de partager gratuitement des techniques ancestrales pour la transmission du savoir." },
    { name: "Commentaires et évaluations", description: "Système de notation et d’avis sur les traitements et les cliniques." },
    { name: "Monétisation", description: "Abonnements premium, publicité éthique, commissions sur ventes, formations certifiées, partenariats avec laboratoires." },
  ];

  const impact = [
    "Sauvegarde du patrimoine médical camerounais.",
    "Valorisation scientifique des savoirs traditionnels.",
    "Création d’un pont entre médecine moderne et ancestrale.",
    "Autonomisation économique des praticiens locaux.",
  ];

  const actors = [
    { name: "SuperAdmin", features: ["Authentification et gestion globale", "Création/gestion des comptes utilisateurs", "Validation des publications", "Gestion des archives médicales", "Supervision des cliniques et praticiens", "Modération des commentaires et évaluations"] },
    { name: "Membres SOCAphy (Admins)", features: ["Publier et valider des articles scientifiques", "Encadrer les praticiens et cliniques", "Gérer les commissions techniques", "Diffuser des formations et contenus pédagogiques"] },
    { name: "Cliniques traditionnelles", features: ["Créer un compte et profil clinique", "Publier des traitements certifiés", "Gérer les rendez‑vous et ventes", "Interagir avec les patients", "Accéder à l’annuaire et visibilité publique"] },
    { name: "Praticiens privés", features: ["Publier gratuitement des savoirs ancestraux", "Décrire plantes et origines ethniques", "Contribuer aux archives médicales", "Participer aux groupes de médecine traditionnelle"] },
    { name: "Contributeurs libres", features: ["Partager des techniques ancestrales", "Ajouter des précautions et avertissements", "Participer à la vulgarisation scientifique"] },
    { name: "Clients / Patients", features: ["Rechercher un traitement traditionnel", "Acheter un traitement certifié", "Localiser une clinique traditionnelle", "Commenter et noter un traitement ou une clinique"] },
    { name: "Grand public curieux", features: ["Consulter librement les articles", "Apprendre des techniques simples gratuitement", "Découvrir les archives et l’histoire des pratiques", "Suivre les actualités de la SOCAphy"] },
  ];

  return (
    <section className="p-8 bg-gray-50 min-h-screen">
      {/* Concept général */}
      <h1 className="text-3xl font-bold text-green-700 mb-6">Concept général</h1>
      <p className="max-w-3xl mb-12 text-gray-700">
        Une plateforme numérique qui documente, valorise et connecte les acteurs de la médecine traditionnelle au Cameroun — praticiens, chercheurs, patients et institutions — tout en garantissant la fiabilité scientifique et la traçabilité des pratiques.
      </p>

      {/* Modules fonctionnels */}
      <h2 className="text-2xl font-bold text-green-700 mb-4">Modules fonctionnels</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {modules.map((m, i) => (
          <div key={i} className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-green-800 mb-2">{m.name}</h3>
            <p className="text-gray-600 text-sm">{m.description}</p>
          </div>
        ))}
      </div>

      {/* Impact attendu */}
      <h2 className="text-2xl font-bold text-green-700 mb-4">Impact attendu</h2>
      <ul className="list-disc pl-6 mb-12 text-gray-700 space-y-2">
        {impact.map((i, idx) => (
          <li key={idx}>{i}</li>
        ))}
      </ul>

      {/* Acteurs */}
      <h2 className="text-2xl font-bold text-green-700 mb-4">Acteurs & Fonctionnalités</h2>
      <div className="space-y-6">
        {actors.map((actor, idx) => (
          <div key={idx} className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-green-800 mb-2">{actor.name}</h3>
            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              {actor.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
