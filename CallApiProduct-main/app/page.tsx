import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-red-50 px-6">

      {/* Hero */}
      <div className="text-center max-w-2xl">

        <h1 className="text-5xl font-bold mb-4 text-red-700">
          🍝 Bella Tavola
        </h1>

        <p className="text-gray-600 mb-8">
          Authentic Italian cuisine made with love and fresh ingredients.  
          Enjoy pasta, pizza, and traditional Italian flavors.
        </p>

        <div className="flex gap-4 justify-center">
          <Link href="/products">
            <button className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition">
              View Menu
            </button>
          </Link>

          <Link href="/contact">
            <button className="border border-red-600 text-red-600 px-6 py-3 rounded-lg hover:bg-red-100 transition">
              Contact Us
            </button>
          </Link>
        </div>

      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-4xl">

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h2 className="text-green-600 text-xl font-bold mb-2">🍝 Fresh Pasta</h2>
          <p className="text-gray-500 text-sm">
            Our pasta is made with fresh ingredients for authentic Italian flavor.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h2 className="text-green-600 text-xl font-bold mb-2">🍕 Wood-Fired Pizza</h2>
          <p className="text-gray-500 text-sm">
            Traditional Italian pizza baked to perfection.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h2 className="text-green-600 text-xl font-bold mb-2">🇮🇹 Authentic Taste</h2>
          <p className="text-gray-500 text-sm">
            Experience the true taste of Italy in every dish we serve.
          </p>
        </div>

      </div>

    </main>
  );
}