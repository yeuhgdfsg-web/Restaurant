import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link to="/" className="text-2xl font-bold tracking-wide text-orange-600">
          Savory Bites
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium text-gray-700 md:flex">
          <Link to="/" className="transition hover:text-orange-600">
            Home
          </Link>
          <Link to="/menu" className="transition hover:text-orange-600">
            Menu
          </Link>
          <Link to="/about" className="transition hover:text-orange-600">
            About
          </Link>
          <Link to="/contact" className="transition hover:text-orange-600">
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
