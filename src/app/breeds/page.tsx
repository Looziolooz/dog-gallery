export default async function BreedsPage() {
  const res = await fetch("https://dog.ceo/api/breeds/list/all");
  const data = await res.json();
  const breeds = Object.keys(data.message);

  return (
    <main className="p-6">
      <h1 className="text-xl font-bold">Lista di tutte le razze 🐾</h1>
      <ul className="mt-4 grid grid-cols-2 gap-2">
        {breeds.map((breed) => (
          <li key={breed} className="p-2 border rounded">
            {breed}
          </li>
        ))}
      </ul>
    </main>
  );
}
