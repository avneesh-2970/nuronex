import { useState } from "react";
import { Link } from "react-router-dom";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white text-gray-900 w-full">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center h-16  ">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-purple-400">
          NURONEX
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 font-semibold">
          <Link to="/" className="hover:text-purple-400 transition">Home</Link>
          <Link to="/about" className="hover:text-purple-400 transition">About</Link>
          <Link to="/services" className="hover:text-purple-400 transition">Services</Link>
          {/* <Link to="/blog" className="hover:text-purple-400 transition">Blog</Link> */}
          <Link to="/contact" className="hover:text-purple-400 transition">Contact</Link>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-6 pb-4 space-y-4 bg-white font-semibold">
          <Link to="/" className="block hover:text-purple-400">Home</Link>
          <Link to="/about" className="block hover:text-purple-400">About</Link>  
          <Link to="/services" className="block hover:text-purple-400">Services</Link>
          {/* <Link to="/blog" className="block hover:text-purple-400">Blog</Link> */}
          <Link to="/contact" className="block hover:text-purple-400">Contact</Link>
        </div>
      )}
    </nav>
  );
};