import Link from "next/link";

export default async function HomePage() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">🐶 Dog API Playground</h1>
      <ul className="mt-4 space-y-2">
        <li><Link href="/breeds">Lista razze</Link></li>
        <li><Link href="/random">Cane casuale</Link></li>
        <li><Link href="/subbreeds">Sottorazze</Link></li>
        <li><Link href="/gallery">Galleria</Link></li>
      </ul>
    </main>
  );
}
