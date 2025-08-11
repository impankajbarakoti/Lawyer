import { Link, NavLink } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Navbar() {
  useEffect(() => {
    AOS.init({ duration: 700, once: true });
  }, []);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Blogs", path: "/blogs" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo on left */}
        <Link
          to="/"
          className="text-2xl font-bold text-blue-700 tracking-wide"
          data-aos="fade-down"
        >
          Lawyer
        </Link>

        {/* Nav items in center */}
        <ul
          className="flex space-x-8 absolute left-1/2 transform -translate-x-1/2"
          data-aos="fade-down"
          data-aos-delay="100"
        >
          {navItems.map((item) => (
            <li key={item.name} className="relative group">
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `transition-colors duration-300 ${
                    isActive ? "text-blue-700 font-semibold" : "text-gray-700"
                  }`
                }
              >
                {item.name}
              </NavLink>
              <span className="absolute left-0 bottom-[-6px] w-0 h-[2px] bg-blue-700 transition-all group-hover:w-full"></span>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
