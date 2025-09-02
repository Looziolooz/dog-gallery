import Image from "next/image";

export default async function GalleryPage() {
  const res = await fetch("https://dog.ceo/api/breeds/image/random/12");
  const data = await res.json();
  const images: string[] = data.message;

  return (
    <main className="p-6">
      <h1 className="text-xl font-bold">Galleria di cani 🐕‍🦺</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
        {images.map((url, i) => (
          <div key={i} className="relative w-full h-48">
            <Image
              src={url}
              alt="Dog"
              fill
              className="rounded shadow object-cover"
            />
          </div>
        ))}
      </div>
    </main>
  );
}

