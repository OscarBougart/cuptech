import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Handle scroll to hide/show nav
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowNav(false); // hide on scroll down
      } else {
        setShowNav(true); // show on scroll up
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 
        transition-all duration-500 ease-in-out
        ${showNav ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}
        bg-[#FBE7C6] border-b-4  shadow-md font-luckiest`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <img
              src="https://flowbite.com/docs/images/logo.svg"
              alt="SpiritStack Logo"
              className="h-10 w-10 mr-3"
            />
            <span className="text-2xl font-extrabold text-[#8B1E00] tracking-widest">
              SpiritStack
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8">
            <a href="#" className="text-[#8B1E00] hover:text-yellow-600">
              Home
            </a>
            <a href="#" className="text-[#8B1E00] hover:text-yellow-600">
              Techniques
            </a>
            <a href="#" className="text-[#8B1E00] hover:text-yellow-600">
              About
            </a>
            <a href="#" className="text-[#8B1E00] hover:text-yellow-600">
              Contact
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-[#8B1E00] hover:text-yellow-600 focus:outline-none"
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* === Animated Mobile Dropdown === */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="md:hidden bg-[#FBE7C6] border-t-4 border-[#8B1E00] overflow-hidden"
          >
            <div className="px-4 pt-2 pb-3 space-y-1 flex flex-col">
              <motion.a
                whileHover={{ x: 5, color: "#E5B400" }}
                href="#"
                className="block px-3 py-2 text-[#8B1E00] rounded"
              >
                Home
              </motion.a>
              <motion.a
                whileHover={{ x: 5, color: "#E5B400" }}
                href="#"
                className="block px-3 py-2 text-[#8B1E00] rounded"
              >
                Techniques
              </motion.a>
              <motion.a
                whileHover={{ x: 5, color: "#E5B400" }}
                href="#"
                className="block px-3 py-2 text-[#8B1E00] rounded"
              >
                About
              </motion.a>
              <motion.a
                whileHover={{ x: 5, color: "#E5B400" }}
                href="#"
                className="block px-3 py-2 text-[#8B1E00] rounded"
              >
                Contact
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
