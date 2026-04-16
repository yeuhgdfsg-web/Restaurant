import aboutImage from "../assets/about.jpg";

function About() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
            About Our Restaurant
          </p>

          <h2 className="mt-4 text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
            A Story of Passion, Flavor, and Hospitality
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Savory Bites was created from a love of exceptional food and warm
            moments shared around the table. Our mission is to serve memorable
            dishes crafted from fresh ingredients, elegant techniques, and a
            deep respect for culinary tradition.
          </p>

          <p className="mt-4 text-lg leading-8 text-gray-600">
            Every plate we serve is designed to bring together taste,
            presentation, and comfort in a way that makes every visit feel
            special.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl bg-stone-50 p-5 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900">Fresh Ingredients</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                We carefully select premium ingredients for every dish.
              </p>
            </div>

            <div className="rounded-2xl bg-stone-50 p-5 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900">Skilled Chefs</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Our chefs combine creativity, precision, and passion.
              </p>
            </div>

            <div className="rounded-2xl bg-stone-50 p-5 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900">Warm Atmosphere</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                We create a dining space that feels elegant and welcoming.
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-orange-100 blur-2xl"></div>

          <img
            src={aboutImage}
            alt="Restaurant interior"
            className="relative h-full w-full rounded-[2rem] object-cover shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}

export default About;
