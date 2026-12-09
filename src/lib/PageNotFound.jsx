import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Home, AlertCircle } from "lucide-react";

function BlobButton({ to, onClick, variant = "primary", children }) {
  const content = (
    <>
      <span className="blob-btn__label">{children}</span>
      <span className="blob-btn__inner">
        <span className="blob-btn__blobs">
          <span className="blob-btn__blob" />
          <span className="blob-btn__blob" />
          <span className="blob-btn__blob" />
          <span className="blob-btn__blob" />
        </span>
      </span>
    </>
  );
  const className = `blob-btn blob-btn--${variant}`;

  if (to) {
    return (
      <Link to={to} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={className}>
      {content}
    </button>
  );
}

function BlobFilter() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      version="1.1"
      className="absolute w-0 h-0"
      aria-hidden="true"
    >
      <defs>
        <filter id="blob-goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="
              1 0 0 0 0
              0 1 0 0 0
              0 0 1 0 0
              0 0 0 21 -7
            "
            result="goo"
          />
          <feBlend in="SourceGraphic" in2="goo" />
        </filter>
      </defs>
    </svg>
  );
}

export default function PageNotFound() {
  const location = useLocation();
  const pageName = location.pathname.substring(1) || "unknown";

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#101010] px-6 py-20">
      <BlobFilter />

      {/* BACKGROUND EFFECTS */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-150px] right-[-100px] w-[450px] h-[450px] bg-red-600/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-150px] left-[-100px] w-[400px] h-[400px] bg-red-600/10 blur-[150px] rounded-full" />

        {/* GRID PATTERN */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* MAIN CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 max-w-2xl w-full text-center"
      >
        {/* SMALL LABEL */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <span className="w-10 h-[2px] bg-red-600" />

          <span className="text-red-500 font-mono text-xs tracking-[0.35em] uppercase">
            Error 404 / System Notice
          </span>

          <span className="w-10 h-[2px] bg-red-600" />
        </motion.div>

        {/* ANIMATED 404 */}
        <div className="relative mb-6">
          <motion.h1
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              type: "spring",
              stiffness: 100,
            }}
            className="text-[130px] sm:text-[180px] md:text-[220px] font-black leading-none tracking-tighter text-white"
          >
            <span className="text-red-600">4</span>

            <motion.span
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="inline-block text-white"
            >
              0
            </motion.span>

            <span className="text-red-600">4</span>
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="h-[2px] w-24 bg-red-600 mx-auto mt-5"
          />
        </div>

        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-center gap-2 text-gray-500">
            <AlertCircle size={16} className="text-red-500" />

            <span className="text-xs font-mono uppercase tracking-[0.2em]">
              Destination unavailable
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Page Not Found<span className="text-red-600">.</span>
          </h2>

          <p className="text-gray-400 text-sm md:text-base leading-7 max-w-md mx-auto">
            Looks like you've reached an unexpected destination. The page you're
            looking for doesn't exist or may have been removed.
          </p>
        </motion.div>

        {/* BLOB BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-5 mt-10"
        >
          <BlobButton to="/" variant="primary">
            <Home size={17} />
            Back to Home
          </BlobButton>

          <BlobButton onClick={() => window.history.back()} variant="secondary">
            <ArrowLeft size={16} />
            Go Back
          </BlobButton>
        </motion.div>

        {/* FOOTER */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-20"
        >
          <div className="flex items-center justify-center gap-3">
            <span className="w-8 h-px bg-white/10" />

            <p className="text-gray-600 text-[10px] tracking-[0.3em] uppercase">
              East New Technology
            </p>

            <span className="w-8 h-px bg-white/10" />
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
}
