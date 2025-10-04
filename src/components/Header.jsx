import { motion } from "framer-motion";
import { useState } from "react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <motion.h1
          className="text-2xl font-bold text-primary"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          BuildX Constructions
        </motion.h1>

        <nav className="hidden md:flex gap-6 font-medium text-gray-700">
          <a href="#home" className="hover:text-primary">Home</a>
          <a href="#services" className="hover:text-primary">Services</a>
          <a href="#projects" className="hover:text-primary">Projects</a>
          <a href="#about" className="hover:text-primary">About</a>
          <a href="#events" className="hover:text-primary">Events</a>
          <a href="#contact" className="hover:text-primary">Contact</a>
        </nav>

        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      </div>

      {menuOpen && (
        <motion.div
          className="bg-white flex flex-col items-center py-4 space-y-3 md:hidden"
          initial={{ height: 0 }}
          animate={{ height: "auto" }}
        >
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </motion.div>
      )}
    </header>
  );
};

export default Header;
