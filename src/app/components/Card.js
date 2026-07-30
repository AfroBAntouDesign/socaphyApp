export default function Card({ title }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
      <h3 className="text-lg font-semibold">{title}</h3>
    </div>
  );
}
