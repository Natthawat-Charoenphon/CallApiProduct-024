import Link from "next/link";

const RegisterPage = () => {
  return (
    <main className="min-h-screen flex items-center justify-center bg-red-50">

      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

        <h1 className="text-3xl font-bold text-center text-red-700 mb-2">
          Bella Tavola
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Join our Italian dining experience 🍝
        </p>

        <h2 className="text-green-600 text-xl font-semibold text-center mb-6">
          Create an Account
        </h2>

        <form className=" text-green-600 flex flex-col gap-4">

          <input
            type="text"
            placeholder="Full Name"
            className="border p-3 rounded-md"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="border p-3 rounded-md"
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-3 rounded-md"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="border p-3 rounded-md"
          />

          <button className="bg-red-600 text-white py-3 rounded-md hover:bg-red-700 transition">
            Register
          </button>

        </form>

        <p className="text-center text-gray-600 mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-red-600 font-semibold">
            Login
          </Link>
        </p>

      </div>

    </main>
  );
};

export default RegisterPage;