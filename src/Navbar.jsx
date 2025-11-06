import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: "/home", label: "Home" },
    { path: "/experience", label: "Experience" },
    { path: "/blogs", label: "Blogs" },
    { path: "/about", label: "About" },
  ];

  const toggleMenu = () => setOpen((p) => !p);
  const closeMenu = () => setOpen(false);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full z-50 bg-gradient-to-b from-[#050016]/90 via-[#08001a]/70 to-transparent backdrop-blur-lg border-b border-[#9d4edd]/20 shadow-[0_0_20px_#9d4edd30]"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Brand */}
        <Link
          to="/home"
          className="text-2xl font-bold text-transparent bg-gradient-to-r from-[#9d4edd] via-[#c77dff] to-[#00ffff] bg-clip-text drop-shadow-[0_0_12px_#c77dff80]"
        >
          Auralis
        </Link>

        {/* Desktop menu */}
        <div className="hidden md:flex gap-8 font-medium text-gray-200">
          {navItems.map(({ path, label }) => {
            const isActive = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`relative transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-[#9d4edd] via-[#c77dff] to-[#00ffff] bg-clip-text text-transparent drop-shadow-[0_0_12px_#c77dff80]"
                    : "hover:text-2xl font-bold text-transparent bg-gradient-to-r from-[#9d4edd] via-[#c77dff] to-[#00ffff] bg-clip-text drop-shadow-[0_0_12px_#c77dff80]"
                }`}
              >
                {label}
                {isActive && (
                  <motion.div
                    layoutId="underline"
                    className="absolute left-0 right-0 -bottom-1 h-[2px] bg-gradient-to-r from-[#9d4edd] via-[#c77dff] to-[#00ffff] rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Hamburger button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-[#c77dff] hover:text-[#00ffff] transition"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="md:hidden absolute top-full left-0 w-full bg-[#070015]/95 backdrop-blur-xl border-t border-[#9d4edd]/30 shadow-[0_0_30px_#9d4edd40]"
          >
            <div className="flex flex-col items-center py-6 space-y-4 text-lg text-gray-200">
              {navItems.map(({ path, label }) => {
                const isActive = location.pathname === path;
                return (
                  <Link
                    key={path}
                    to={path}
                    onClick={closeMenu}
                    className={`w-full text-center py-2 transition ${
                      isActive
                        ? "bg-gradient-to-r from-[#9d4edd] via-[#c77dff] to-[#00ffff] bg-clip-text text-transparent font-semibold drop-shadow-[0_0_10px_#c77dff90]"
                        : "hover:text-[#c77dff]"
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
