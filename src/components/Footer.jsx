function Footer() {
  return (
    <footer className="bg-gray-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div>
            <h3 className="text-2xl font-bold text-orange-500">Savory Bites</h3>
            <p className="mt-2 text-sm text-gray-400">
              Crafted flavors, warm moments, and a memorable dining experience.
            </p>
          </div>

          <div className="text-sm text-gray-400">
            <p>123 Flavor Street, Cairo, Egypt</p>
            <p className="mt-1">+20 123 456 7890</p>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-4 text-center text-sm text-gray-500">
          <p>&copy; 2026 Savory Bites. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
