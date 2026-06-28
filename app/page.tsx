import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      <Navbar />

      <section className="flex flex-col items-center justify-center text-center px-6 py-32">

        <div className="max-w-4xl">

          <h1 className="text-7xl font-bold leading-tight mb-8">
            AI Workforce Infrastructure
            <span className="text-purple-500"> for the Future</span>
          </h1>

          <p className="text-gray-400 text-xl mb-10">
            Ronninn connects verified experts with the world’s most innovative AI companies.
          </p>

          <div className="flex items-center justify-center gap-6">

            <button className="bg-purple-600 px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-purple-700 transition">
              Get Started
            </button>

            <button className="border border-gray-700 px-8 py-4 rounded-2xl text-lg hover:border-purple-500 transition">
              Hire Talent
            </button>

          </div>

        </div>

      </section>

    </main>
  );
}