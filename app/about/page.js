export default function About() {
  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-violet-50 px-6 py-10">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl grid md:grid-cols-2 overflow-hidden">

        {/* Left */}
        <div className="bg-violet-600 text-white p-8 flex flex-col justify-center">
          <h1 className="text-4xl font-bold mb-3">About Bitlinks</h1>

          <p className="text-violet-100 leading-7">
            Bitlinks is a fast, secure, and simple URL shortener that helps
            you convert long links into short, shareable URLs in just one click.
          </p>
        </div>

        {/* Right */}
        <div className="p-8 flex flex-col justify-center">

          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Why Choose Bitlinks?
          </h2>

          <div className="space-y-4 text-gray-600">

            <div className="flex items-start gap-3">
              <span className="text-xl">⚡</span>
              <p>Create short links instantly with a clean and simple interface.</p>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-xl">🔒</span>
              <p>Your links are secure, reliable, and easy to manage.</p>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-xl">🌍</span>
              <p>Access your shortened URLs anytime, anywhere.</p>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-xl">🚀</span>
              <p>Designed with Next.js and Tailwind CSS for speed and performance.</p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}