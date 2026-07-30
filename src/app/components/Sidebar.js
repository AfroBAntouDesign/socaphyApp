export default function Sidebar() {
  return (
    <aside className="w-64 bg-green-900 text-white min-h-screen p-4">
      <h2 className="text-lg font-semibold mb-4">Acteurs</h2>
      <ul className="space-y-2">
        <li><a href="/Dashboard" className="hover:text-green-300">SuperAdmin</a></li>
        <li><a href="/Dashboard/admins" className="hover:text-green-300">Admins SOCAphy</a></li>
        <li><a href="/cliniques" className="hover:text-green-300">Cliniques</a></li>
        <li><a href="/praticiens" className="hover:text-green-300">Praticiens privés</a></li>
        <li><a href="/contributeurs" className="hover:text-green-300">Contributeurs libres</a></li>
        <li><a href="/clients" className="hover:text-green-300">Clients / Patients</a></li>
        <li><a href="/concept" className="hover:text-green-300">concept</a></li>
      </ul>
    </aside>
  );
}
