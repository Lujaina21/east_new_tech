import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  Cpu,
  Code2,
  Network,
  Wrench,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const techSubLinks = [
  {
    label: "Beckhoff",
    path: "/technology/beckhoff",
    icon: Cpu,
    desc: "World-class automation hardware",
  },
  {
    label: "TwinCAT",
    path: "/technology/twincat",
    icon: Code2,
    desc: "Integrated engineering platform",
  },
  {
    label: "EtherCAT",
    path: "/technology/ethercat",
    icon: Network,
    desc: "Real-time fieldbus technology",
  },
  {
    label: "Our Solutions",
    path: "/technology/solutions",
    icon: Wrench,
    desc: "Custom system integration",
  },
];

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Technology", path: "/technology", hasSubmenu: true },
  { label: "Projects", path: "/projects" },
  { label: "Media Center", path: "/media" },
  { label: "About Us", path: "/about" },
  { label: "Contact Us", path: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [techOpen, setTechOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setTechOpen(false);
  }, [location.pathname]);

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-gray-700 backdrop-blur-md shadow-lg" : "bg-gray-700"
      }`}
    >
      {/* Top accent line */}
      <div className="h-[4px] bg-signal-red w-full" />

      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Company Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/images/ENT_logo.png"
              alt="East New Technology Logo"
              className="w-16 h-12 lg:w-20 lg:h-14 object-contain"
            />
            <div className="hidden sm:block">
              <span className="text-white font-heading font-bold text-lg tracking-tight">
                East New Technology
              </span>

              <span className="block text-[10px] font-mono text-gray-400 tracking-widest uppercase">
                System integrator in Egypt
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.hasSubmenu && setTechOpen(true)}
                onMouseLeave={() => link.hasSubmenu && setTechOpen(false)}
              >
                <Link
                  to={link.path}
                  className={`group relative px-4 py-2 text-sm font-medium transition-colors flex items-center gap-1 ${
                    isActive(link.path)
                      ? "text-signal-red"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {link.label}

                  {link.hasSubmenu && (
                    <ChevronDown
                      className={`w-3 h-3 transition-transform ${
                        techOpen ? "rotate-180" : ""
                      }`}
                    />
                  )}

                  {/* Animated Underline */}
                  <span
                    className={`absolute left-4 right-4 bottom-0 h-[2px] bg-signal-red transition-transform duration-300 ease-out motion-reduce:transition-none ${
                      isActive(link.path) || (link.hasSubmenu && techOpen)
                        ? "scale-x-100 origin-left"
                        : "scale-x-0 origin-right group-hover:scale-x-100 group-hover:origin-left"
                    }`}
                  />
                </Link>

                {/* Technology Mega Menu */}
                {link.hasSubmenu && (
                  <AnimatePresence>
                    {techOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 w-[420px] bg-gray-700 backdrop-blur-xl border border-gray-600 rounded-lg shadow-2xl p-4 mt-1"
                      >
                        <div className="grid grid-cols-2 gap-2">
                          {techSubLinks.map((sub) => (
                            <Link
                              key={sub.label}
                              to={sub.path}
                              className="flex items-start gap-3 p-3 rounded-md hover:bg-white/5 transition-colors group"
                            >
                              <sub.icon className="w-5 h-5 text-signal-red mt-0.5 shrink-0" />

                              <div>
                                <span className="text-white text-sm font-medium block">
                                  {sub.label}
                                </span>

                                <span className="text-gray-500 text-xs">
                                  {sub.desc}
                                </span>
                              </div>
                            </Link>
                          ))}
                        </div>

                        <div className="mt-3 pt-3 border-t border-gray-600">
                          <Link
                            to="/technology"
                            className="text-xs text-gray-400 hover:text-signal-red transition-colors font-mono"
                          >
                            VIEW ALL TECHNOLOGIES →
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white p-2"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-gray-700 border-t border-gray-600 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <div key={link.label}>
                  {link.hasSubmenu ? (
                    <>
                      <button
                        onClick={() => setTechOpen(!techOpen)}
                        className="w-full flex items-center justify-between px-3 py-3 text-gray-300 hover:text-white text-sm font-medium"
                        aria-expanded={techOpen}
                      >
                        {link.label}

                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            techOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {techOpen && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: "auto" }}
                            exit={{ height: 0 }}
                            className="overflow-hidden pl-4"
                          >
                            {techSubLinks.map((sub) => (
                              <Link
                                key={sub.label}
                                to={sub.path}
                                className="flex items-center gap-2 px-3 py-2 text-gray-400 hover:text-white text-sm"
                              >
                                <sub.icon className="w-4 h-4" />
                                {sub.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to={link.path}
                      className={`block px-3 py-3 text-sm font-medium ${
                        isActive(link.path)
                          ? "text-signal-red"
                          : "text-gray-300 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
