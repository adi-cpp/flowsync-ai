import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold"
      : "text-gray-700 hover:text-blue-600 transition";

  return (
    <header className="shadow-sm bg-white sticky top-0 z-50">

      <nav
        className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center"
        aria-label="Main Navigation"
      >

        <Link
          to="/"
          aria-label="FlowSync AI Home"
          className="text-2xl font-bold text-blue-600"
        >
          FlowSync AI
        </Link>

        <ul className="flex gap-8">

          <li>
            <NavLink
              to="/"
              className={navLinkClass}
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/product"
              className={navLinkClass}
            >
              Product
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/pricing"
              className={navLinkClass}
            >
              Pricing
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              className={navLinkClass}
            >
              Contact
            </NavLink>
          </li>

        </ul>

      </nav>

    </header>
  );
}