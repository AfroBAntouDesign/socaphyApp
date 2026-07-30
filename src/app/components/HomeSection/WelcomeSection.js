"use client";
import Image from "next/image";
import banner from "../../../../public/banner.png"; // image de bannière

export default function WelcomeSection() {
  return (
    <section className="relative text-center bg-green-700 text-white py-20">
      <Image
        src={banner}
        alt="SOCAphy Banner"
        fill
        className="object-cover opacity-30"
      />
      <div className="relative z-10">
        <h1 className="text-4xl font-bold mb-4">Bienvenue sur SOCAphy App</h1>
        <p className="max-w-2xl mx-auto text-lg">
          La plateforme qui valorise la médecine traditionnelle camerounaise,
          relie les praticiens, les cliniques et les chercheurs pour un avenir
          médical enraciné dans la nature.
        </p>
      </div>
    </section>
  );
}
