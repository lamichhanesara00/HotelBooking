import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Brand Name or Logo */}
        <Link to="/" className="text-xl font-bold text-orange-600">
          Hotel Sherpa Soul
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <Link to="/" className="hover:text-orange-600 transition">Home</Link>
          <Link to="/about" className="hover:text-orange-600 transition">About Us</Link>
          <Link to="/rooms" className="hover:text-orange-600 transition">Rooms & Suites</Link>
          <Link to="/gallery" className="hover:text-orange-600 transition">Gallery</Link>
          
          <Link to="/contact" className="hover:text-orange-600 transition">Contact</Link>
        </nav>

        {/* Right Side: Language + CTA */}
        <div className="flex items-center gap-4">
          {/* Language Switcher */}
          <div className="hidden md:block">
            <span className="text-sm text-gray-500 cursor-pointer hover:text-black">EN</span> |{" "}
            <span className="text-sm text-gray-500 cursor-pointer hover:text-black">中文</span>
          </div>

          {/* Book Now Button */}
          <Link
            to="/booking"
            className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm hover:bg-orange-600 transition"
          >
            Book Now
          </Link>
        </div>
      </div>
    </header>
  );
}
