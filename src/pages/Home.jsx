import { Link } from "react-router-dom";
import heroFood from "../assets/hero.jpg";

function Home() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-stone-950 via-stone-900 to-orange-950 text-white">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute left-10 top-10 h-40 w-40 rounded-full bg-orange-500 blur-3xl"></div>
        <div className="absolute bottom-10 right-10 h-56 w-56 rounded-full bg-yellow-400 blur-3xl"></div>
      </div>

      <div className="relative mx-auto grid min-h-[90vh] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-8">
        <div className="fade-up text-center lg:text-left">
          <p className="mb-4 inline-block rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-sm uppercase tracking-[0.2em] text-orange-200">
            Fine Dining Experience
          </p>

          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
            Taste the Art of
            <span className="block text-orange-400">Modern Cuisine</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            Welcome to Savory Bites, where every dish is crafted with passion,
            fresh ingredients, and unforgettable flavor. Discover a dining
            experience designed to delight every sense.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              to="/menu"
              className="rounded-full bg-orange-500 px-8 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-orange-400"
            >
              View Menu
            </Link>

            <Link
              to="/contact"
              className="rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-white hover:text-gray-900"
            >
              Book a Table
            </Link>
          </div>
        </div>

        <div className="fade-in relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-orange-500/20 blur-2xl"></div>

          <img
            src={heroFood}
            alt="Delicious gourmet dish"
            className="relative w-full rounded-[2rem] object-cover shadow-2xl ring-1 ring-white/10"
          />
        </div>
      </div>
    </section>
  );
}

export default Home;
