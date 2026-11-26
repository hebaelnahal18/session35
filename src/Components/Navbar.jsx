import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink to="/" className="text-2xl font-bold text-blue-600">
          Tailwind
        </NavLink>

        <ul className="flex items-center gap-8">
          <li>
            <NavLink to="/products" className="text-gray-700 hover:text-blue-600 transition">
              Products
            </NavLink>
          </li>

          <li>
            <NavLink to="/download" className="text-gray-700 hover:text-blue-600 transition">
              Download
            </NavLink>
          </li>

          <li>
            <NavLink to="/about" className="text-gray-700 hover:text-blue-600 transition">
              About
            </NavLink>
            
          </li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;