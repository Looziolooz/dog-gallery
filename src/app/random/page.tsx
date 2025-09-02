import Image from "next/image";

export default async function RandomDogPage() {
  const res = await fetch("https://dog.ceo/api/breeds/image/random");
  const data = await res.json();

  return (
    <main className="p-6">
      <h1 className="text-xl font-bold">Cane casuale 🐶</h1>
      <Image
        src={data.message}
        alt="Dog"
        width={400}
        height={300}
        className="mt-4 rounded shadow object-cover"
      />
    </main>
  );
}
