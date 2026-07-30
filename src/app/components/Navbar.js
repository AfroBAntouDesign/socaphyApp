import Image from "next/image";
import logo from "../../../public/logo.png"; // place ton fichier PNG transparent dans /public

export default function Navbar() {
  return (
    <header className="bg-green-700 text-white p-4 flex justify-between items-center">
      <div className="flex items-center space-x-3">
        <Image src={logo} alt="SOCAphy Logo" width={50} height={50} />
        <h1 className="text-xl font-bold">SOCAphy</h1>
      </div>
      <nav className="space-x-4">
        <a href="./" className="hover:underline">Accueil</a>
        <a href="./articles" className="hover:underline">Articles</a>
        <a href="./clinique" className="hover:underline">Cliniques</a>
        <a href="./archieves" className="hover:underline">Archives</a>
        <a href="./communaute" className="hover:underline">Communauté</a>
      </nav>
    </header>
  );
}
