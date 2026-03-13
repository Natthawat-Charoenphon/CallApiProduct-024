const ContactPage = () => {
  return (
    <main className="min-h-screen flex flex-col items-center py-16 px-6 bg-red-50">

      <h1 className="text-red-700 text-4xl font-bold mb-2">
        Bella Tavola
      </h1>

      <h2 className="text-gray-800 text-2xl font-semibold mb-6">
        Contact Us
      </h2>

      <p className="text-gray-600 mb-10 text-center max-w-xl">
        Have questions about our pasta, pizza, or other authentic Italian dishes?
        Send us a message and our team will be happy to assist you.
      </p>

      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

        <form className="flex flex-col gap-4">

          <input
            type="text"
            placeholder="Your Name"
            className="border p-3 rounded-md"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="border p-3 rounded-md"
          />

          <textarea
            placeholder="Your Message"
            className="border p-3 rounded-md h-32"
          />

          <button className="bg-red-600 text-white py-3 rounded-md hover:bg-red-700 transition">
            Send Message
          </button>

        </form>

      </div>

      <div className="mt-10 text-center text-gray-600">
        <p className="font-semibold">Bella Tavola Italian Restaurant</p>
        <p>Surat Thani, Thailand</p>
        <p>Email: BellaTavola@gmail.com</p>
        <p>Tel: 088-888-8888</p>
      </div>

    </main>
  );
};

export default ContactPage;