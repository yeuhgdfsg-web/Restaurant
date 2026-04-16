import MenuCard from "../components/MenuCard";
import { menuItems } from "../data/menuData";

function Menu() {
  return (
    <section className="bg-stone-50 py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
            Our Special Menu
          </p>
          <h2 className="mt-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Crafted for Every Taste
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Explore our carefully curated dishes made with premium ingredients,
            elegant presentation, and unforgettable flavor.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {menuItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Menu;
