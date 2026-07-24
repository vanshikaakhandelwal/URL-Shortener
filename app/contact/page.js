export default function Contact() {
  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-violet-50 px-6 py-10">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl grid md:grid-cols-2 overflow-hidden">

        {/* Left */}
        <div className="bg-violet-600 text-white p-8 flex flex-col justify-center">
          <h1 className="text-4xl font-bold mb-3">Contact Us</h1>

          <p className="text-violet-100">
            We'd love to hear from you. Send us your questions or feedback.
          </p>

          <div className="mt-6 space-y-3 text-sm">
            <p>📧 support@bitlinks.com</p>
            <p>📞 +91 98765 43210</p>
            <p>📍 New Delhi, India</p>
          </div>
        </div>

        {/* Right */}
        <div className="p-8">
          <form className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-violet-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-violet-500"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-violet-500"
            />

            <button
              className="w-full bg-violet-600 hover:bg-violet-700 text-white py-2.5 rounded-lg font-semibold transition"
            >
              Send Message 🚀
            </button>

          </form>
        </div>

      </div>
    </div>
  );
}