const AboutPage = () => {
  return (
    <main className="min-h-screen flex flex-col items-center px-6 py-16 bg-red-50">

      <h1 className="text-red-700 text-4xl font-bold mb-2">
        Bella Tavola
      </h1>

      <p className="text-gray-500 mb-6">
        Authentic Italian Dining 🍝
      </p>

      <p className="text-gray-600 text-center max-w-2xl mb-10">
        Bella Tavola is an Italian-style restaurant founded with the idea of bringing
        people together through delicious food and a warm dining atmosphere.
        The name “Bella Tavola” comes from the Italian language, where “Bella”
        means beautiful and “Tavola” means table. Together, it represents a
        beautiful dining table filled with great food and happy moments.

        Inspired by traditional Italian family meals, our restaurant recreates
        the feeling of friends and family gathering together to enjoy fresh pasta,
        pizza, and homemade dishes.

        Since its opening, Bella Tavola has focused on serving high-quality
        Italian cuisine made with fresh ingredients while maintaining a cozy
        and welcoming environment for every guest.
      </p>

      <div className="grid md:grid-cols-3 gap-6 max-w-4xl">

        <div className="bg-white shadow-md rounded-xl p-6 text-center">
          <h2 className="text-red-700 text-xl font-bold mb-2">Italian Chef</h2>
          <p className="text-gray-500 text-sm">
            Our Italian chef carefully selects fresh ingredients to create
            traditional and authentic Italian flavors.
          </p>
        </div>

        <div className="bg-white shadow-md rounded-xl p-6 text-center">
          <h2 className="text-red-700 text-xl font-bold mb-2">Authentic Taste</h2>
          <p className="text-gray-500 text-sm">
            Every Italian dish is carefully prepared by our experienced chefs
            to deliver the true taste of Italy.
          </p>
        </div>

        <div className="bg-white shadow-md rounded-xl p-6 text-center">
          <h2 className="text-red-700 text-xl font-bold mb-2">Made with Love</h2>
          <p className="text-gray-500 text-sm">
            Every dish is prepared with love, care, and attention to detail
            to give our guests the best dining experience.
          </p>
        </div>

      </div>

    </main>
  );
};

export default AboutPage;