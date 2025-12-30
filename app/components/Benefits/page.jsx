export default function Benefits() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-gray-800">
          Benefits
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-lg font-medium text-gray-700">
              ✔ No travel required
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-lg font-medium text-gray-700">
              ✔ Faster medical access
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-lg font-medium text-gray-700">
              ✔ Affordable healthcare
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
