import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const linkClass =
  "group flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-all duration-300";

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById("hero");

      if (hero) {
        const heroBottom = hero.getBoundingClientRect().bottom + window.scrollY;
        setShowBackToTop(window.scrollY > heroBottom);
      } else {
        setShowBackToTop(window.scrollY > 500);
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isHovered) {
      setTypedText("");
      return;
    }

    const text = "Back to Top";
    let index = 0;

    const typingInterval = setInterval(() => {
      index++;
      setTypedText(text.slice(0, index));

      if (index >= text.length) {
        clearInterval(typingInterval);
      }
    }, 80);

    return () => clearInterval(typingInterval);
  }, [isHovered]);

  const navigation = [
    { label: "Home", path: "/" },
    { label: "Technology", path: "/technology" },
    { label: "Projects", path: "/projects" },
    { label: "Media Center", path: "/media" },
    { label: "About Us", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  const technologies = [
    { label: "Beckhoff", path: "/technology/beckhoff" },
    { label: "TwinCAT", path: "/technology/twincat" },
    { label: "EtherCAT", path: "/technology/ethercat" },
    { label: "Our Solutions", path: "/technology/solutions" },
  ];

  return (
    <>
      <footer className="relative overflow-hidden bg-gray-700 text-gray-300">
        {/* Animated Top Border */}
        <div className="relative h-[2px] w-full overflow-hidden bg-gray-600">
          <motion.div
            className="absolute inset-y-0 left-0 w-1/3 bg-signal-red"
            animate={{ x: ["-100%", "400%"] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>

        {/* Background Glow */}
        <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-red-600/10 blur-[120px]" />

        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-red-900/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* Main Footer */}
          <motion.div
            className="grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15 },
              },
            }}
          >
            {/* Brand */}
            <motion.div variants={fadeUp}>
              <Link to="/" className="mb-6 inline-flex items-center gap-3">
                {/* Company Logo */}
                <motion.img
                  src="/images/ENT_logo.png"
                  alt="East New Technology Logo"
                  whileHover={{ rotate: 8, scale: 1.08 }}
                  transition={{ duration: 0.3 }}
                  className="h-12 w-16 object-contain"
                />

                <span className="font-heading text-lg font-bold tracking-tight text-white">
                  East New <span className="text-signal-red">Technology</span>
                </span>
              </Link>

              <p className="max-w-xs text-sm leading-7 text-gray-300">
                System Integrator for Beckhoff Automation GmbH in Egypt.
                Delivering innovative industrial automation solutions since
                2014.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <span className="h-px w-8 bg-signal-red" />
                <span className="font-mono text-xs tracking-[0.2em] text-red-400">
                  EST. 2014
                </span>
              </div>
            </motion.div>

            {/* Navigation */}
            <motion.div variants={fadeUp}>
              <h4 className="mb-7 font-heading text-xs font-bold uppercase tracking-[0.2em] text-white">
                Navigation
              </h4>

              <div className="space-y-4">
                {navigation.map((item, index) => (
                  <Link key={item.label} to={item.path} className={linkClass}>
                    <span className="font-mono text-[10px] text-gray-400">
                      0{index + 1}
                    </span>

                    <span className="relative">
                      {item.label}
                      <span className="absolute -bottom-1 left-0 h-px w-0 bg-signal-red transition-all duration-300 group-hover:w-full" />
                    </span>

                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Technology */}
            <motion.div variants={fadeUp}>
              <h4 className="mb-7 font-heading text-xs font-bold uppercase tracking-[0.2em] text-white">
                Technology
              </h4>

              <div className="space-y-4">
                {technologies.map((item) => (
                  <Link key={item.label} to={item.path} className={linkClass}>
                    <span className="h-1 w-1 rounded-full bg-signal-red transition-all duration-300 group-hover:scale-150 group-hover:shadow-[0_0_8px_#ef4444]" />
                    {item.label}
                  </Link>
                ))}

                <a
                  href="https://www.beckhoff.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <span className="h-1 w-1 rounded-full bg-signal-red transition-all duration-300 group-hover:scale-150 group-hover:shadow-[0_0_8px_#ef4444]" />
                  Beckhoff Global
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </motion.div>

            {/* Contact */}
            <motion.div variants={fadeUp}>
              <h4 className="mb-7 font-heading text-xs font-bold uppercase tracking-[0.2em] text-white">
                Get In Touch
              </h4>

              <div className="space-y-5">
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-3"
                >
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-signal-red" />
                  <span className="text-sm leading-6 text-gray-300">
                    Cairo, Egypt
                  </span>
                </motion.div>

                <motion.a
                  href="mailto:info@eastnewtech.com"
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-3 text-sm text-gray-300 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-signal-red" />
                  info@eastnewtech.com
                </motion.a>

                <motion.a
                  href="tel:+201011504011"
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-3 text-sm text-gray-300 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-signal-red" />
                  +20 101 150 4011
                </motion.a>

                <motion.a
                  href="tel:+201222609603"
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-3 text-sm text-gray-300 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-signal-red" />
                  +20 122 260 9603
                </motion.a>
              </div>
            </motion.div>
          </motion.div>

          {/* Bottom Section */}
          <div className="border-t border-white/15 py-7">
            <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
              <p className="text-center font-mono text-[10px] tracking-wider text-gray-300 md:text-left">
                © {new Date().getFullYear()} EAST NEW TECHNOLOGY. ALL RIGHTS
                RESERVED.
              </p>

              <div className="flex items-center gap-2 text-xs text-gray-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal-red" />
                Authorized Beckhoff Partner in Egypt
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Back To Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocus={() => setIsHovered(true)}
            onBlur={() => setIsHovered(false)}
            aria-label="Back to top"
            className="group fixed bottom-8 right-8 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-signal-red text-white shadow-lg"
          >
            <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1" />

            {/* Typing Tooltip */}
            <AnimatePresence>
              {isHovered && (
                <motion.span
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  transition={{ duration: 0.2 }}
                  className="pointer-events-none absolute right-[calc(100%+12px)] top-2 -translate-y-1/2 whitespace-nowrap rounded-md border border-white/10 bg-gray-900 px-3 py-2 font-mono text-xs text-white shadow-xl"
                >
                  {typedText}
                  <span className="ml-0.5 inline-block h-3 w-[1px] animate-pulse bg-signal-red align-middle" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
