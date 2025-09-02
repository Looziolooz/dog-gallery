export default async function SubBreedsPage() {
  const res = await fetch("https://dog.ceo/api/breed/bulldog/list");
  const data = await res.json();
  const subBreeds: string[] = data.message;

  return (
    <main className="p-6">
      <h1 className="text-xl font-bold">Sottorazze del Bulldog 🐕</h1>
      {subBreeds.length === 0 ? (
        <p>Nessuna sottorazza trovata</p>
      ) : (
        <ul className="mt-4 list-disc list-inside">
          {subBreeds.map((sub) => (
            <li key={sub}>{sub}</li>
          ))}
        </ul>
      )}
    </main>
  );
}
