"use client";
import { useState } from "react";
export default function ClinicsPage() {
  // Exemple de données simulées (à remplacer par une API ou DB)
  const products = [
    {
      id: 1,
      name: "Infusion de Neem",
      image: "../../../public/product03.jpg",
      price: "2500 FCFA",
      description: "Infusion traditionnelle des feuilles de Neem, reconnue pour ses vertus immunitaires.",
    },
    {
      id: 2,
      name: "Huile de Gingembre",
      image: "/public/product02.jpg",
      price: "3500 FCFA",
      description: "Huile extraite de racine de gingembre, utilisée contre les inflammations et douleurs musculaires.",
    },
    {
      id: 3,
      name: "Poudre de Moringa",
      image: "../../../public/product01.jpg",
      price: "4000 FCFA",
      description: "Complément naturel riche en vitamines et minéraux, issu des feuilles de Moringa.",
    },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.name} ajouté au panier !`);
  };

  return (
    <section className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-green-700 mb-8">
        Cliniques & Produits traditionnels
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow-md rounded-lg overflow-hidden border border-gray-200"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-green-800">
                {product.name}
              </h2>
              <p className="text-gray-600 text-sm mb-2">{product.description}</p>
              <p className="text-green-700 font-bold mb-4">{product.price}</p>
              <div className="flex gap-3">
                <button className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">
                  En savoir plus
                </button>
                <button
                  onClick={() => addToCart(product)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                >
                  Ajouter au panier
                </button>
                <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
                  Acheter
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Panier simple */}
      <div className="mt-12 bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold text-green-700 mb-4">Panier</h2>
        {cart.length === 0 ? (
          <p className="text-gray-600">Votre panier est vide.</p>
        ) : (
          <ul className="space-y-2">
            {cart.map((item, index) => (
              <li key={index} className="flex justify-between">
                <span>{item.name}</span>
                <span className="text-green-700">{item.price}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
