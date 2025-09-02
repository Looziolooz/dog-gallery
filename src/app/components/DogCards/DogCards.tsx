export default function DogCards() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {/* Map through your dog data and create cards here */}
      <div className="border p-4 rounded-lg">
        <h2 className="text-xl font-bold">Dog Name</h2>
        <p className="mt-2">Some description about the dog.</p>
      </div>
    </div>
  );
}
