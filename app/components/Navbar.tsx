"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-transform duration-500 ${
        show ? "translate-y-0" : "-translate-y-full"
      } bg-gradient-to-r from-gray-900 via-black to-gray-900 shadow-lg border-b border-amber-500/20`}
    >
      <nav className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo - BIGGER SIZE */}
          <Link href="/" className="flex items-center">
            <Image 
              src="/Images/nav-logo.jpg" 
              alt="Ambaari" 
              width={500} 
              height={70}
              className="h-14 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {["Home", "Destinations", "Packages", "About", "Contact"].map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-200 hover:text-amber-400 transition-colors duration-300 font-medium"
              >
                {item}
              </Link>
            ))}
            <button className="bg-gradient-to-r from-amber-500 to-yellow-600 text-black px-6 py-2 rounded-full hover:from-amber-400 hover:to-yellow-500 transition-all duration-300 font-semibold shadow-lg shadow-amber-500/30">
              Book Now
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-amber-400" 
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden py-4 space-y-2 border-t border-amber-500/20">
            {["Home", "Destinations", "Packages", "About", "Contact"].map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block px-4 py-3 text-gray-200 hover:bg-amber-500/10 hover:text-amber-400 rounded transition-all"
                onClick={() => setOpen(false)}
              >
                {item}
              </Link>
            ))}
            <button className="mx-4 w-[calc(100%-2rem)] bg-gradient-to-r from-amber-500 to-yellow-600 text-black px-5 py-3 rounded-full font-semibold shadow-lg">
              Book Now
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}