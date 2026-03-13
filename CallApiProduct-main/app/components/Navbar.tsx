import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-10 py-4 bg-red-700 text-white shadow-md">

      {/* Logo */}
      <div className=" text-yellow-100 text-xl font-bold flex items-center gap-2">
        🍝 Bella Tavola
      </div>

      {/* Menu */}
      <div className="flex gap-6 font-medium">
        <Link href="/" className="hover:text-yellow-200 transition">Home</Link>
        <Link href="/about" className="hover:text-yellow-200 transition">About</Link>
        <Link href="/contact" className="hover:text-yellow-200 transition">Contact</Link>
        <Link href="/products" className="hover:text-yellow-200 transition">Menu</Link>
      </div>

      {/* Auth */}
      <div className="flex gap-4">
        <Link href="/login">
          <button className="bg-white text-red-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition">
            Login
          </button>
        </Link>

        <Link href="/register">
          <button className="bg-white text-red-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition">
            Register
          </button>
        </Link>
      </div>

    </nav>
  );
};

export default Navbar;