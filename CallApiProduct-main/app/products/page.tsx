const ProductPage = async () => {

  const res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/filter.php?a=Italian",
    { cache: "no-store" }
  );

  const data = await res.json();
  const meals = data.meals;

  return (
    <main className="p-10 bg-red-50 min-h-screen">

      <h1 className="text-4xl font-bold text-center text-red-700 mb-10">
        🍝 Bella Tavola Menu
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {meals.slice(0,8).map((item: any) => (
          <div
            key={item.idMeal}
            className="bg-white p-6 rounded-xl shadow text-center hover:shadow-lg transition"
          >

            <img
              src={item.strMealThumb}
              className="mx-auto h-40 object-cover rounded-lg"
              alt={item.strMeal}
            />

            <h2 className=" text-green-600 text-xl font-bold mt-3">{item.strMeal}</h2>

             <p className="text-red-600 font-semibold">${Math.floor(Math.random() * 20) + 10}</p>

            <button className="bg-red-600 text-white px-4 py-2 mt-3 rounded hover:bg-red-700 transition">
              Add to Cart
            </button>

          </div>
        ))}

      </div>

    </main>
  );
};

export default ProductPage;