// import React from 'react';
// import { Link } from 'react-router-dom';
// import { ArrowRight, Zap } from 'lucide-react';
// import { Button } from '@/components/ui/button';

// export default function CTASection() {
//   return (
//     <section className="bg-gray-100 py-20 md:py-28 relative overflow-hidden border-t border-gray-200">
//       {/* Data trace lines */}
//       <div className="absolute top-1/4 left-0 right-0 h-[1px] opacity-20">
//         <div className="animate-data-trace bg-gradient-to-r from-signal-red to-transparent h-full" />
//       </div>
//       <div className="absolute top-3/4 left-0 right-0 h-[1px] opacity-10" style={{ animationDelay: '1.5s' }}>
//         <div className="animate-data-trace bg-gradient-to-r from-signal-red to-transparent h-full" />
//       </div>

//       <div className="relative max-w-4xl mx-auto px-4 lg:px-8 text-center">
//         <Zap className="w-10 h-10 text-signal-red mx-auto mb-6" />
//         <h2 className="font-heading font-bold text-3xl md:text-5xl text-text-primary mb-4">
//           Ready to Automate?
//         </h2>
//         <p className="text-gray-500 text-lg mb-8 max-w-2xl mx-auto">
//           Whether you need Beckhoff products, custom control solutions, or technical support —
//           we are your trusted partner in Egypt.
//         </p>
//         <div className="flex flex-wrap justify-center gap-4">
//           <Button asChild className="bg-signal-red hover:bg-red-700 text-white px-8 py-6 text-sm font-heading font-semibold rounded-sm">
//             <Link to="/contact">
//               Get In Touch <ArrowRight className="w-4 h-4 ml-2" />
//             </Link>
//           </Button>
//           <Button asChild variant="outline" className="border-gray-300 text-text-primary hover:bg-gray-200 px-8 py-6 text-sm font-heading rounded-sm">
//             <Link to="/projects">
//               View Our Work
//             </Link>
//           </Button>
//         </div>
//       </div>
//     </section>
//   );
// }

import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Cpu } from "lucide-react";

function BlobButton({ to, variant = "primary", children }) {
  return (
    <Link to={to} className={`blob-btn blob-btn--${variant}`}>
      <span className="blob-btn__label">{children}</span>
      <span className="blob-btn__inner">
        <span className="blob-btn__blobs">
          <span className="blob-btn__blob" />
          <span className="blob-btn__blob" />
          <span className="blob-btn__blob" />
          <span className="blob-btn__blob" />
        </span>
      </span>
    </Link>
  );
}

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-[#111315] py-24 md:py-32 border-t border-white/10">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[120px]
          top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse"
        />

        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)
            `,
            backgroundSize: "45px 45px",
          }}
        />
        <div className="absolute top-8 left-8 w-16 h-16 border-t border-l border-red-500/30" />
        <div className="absolute bottom-8 right-8 w-16 h-16 border-b border-r border-red-500/30" />
      </div>

      {/* Gooey SVG filter */}
      <svg aria-hidden="true" focusable="false" className="absolute w-0 h-0">
        <defs>
          <filter id="blob-goo">
            <feGaussianBlur
              in="SourceGraphic"
              result="blur"
              stdDeviation="10"
            />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 21 -7"
              result="goo"
            />
            <feBlend in2="goo" in="SourceGraphic" result="mix" />
          </filter>
        </defs>
      </svg>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative inline-flex items-center justify-center mb-8"
        >
          <div className="absolute inset-0 rounded-full bg-red-500/20 blur-xl animate-pulse" />
          <div className="relative w-16 h-16 rounded-xl border border-red-500/40 bg-red-500/10 flex items-center justify-center">
            <Zap className="w-8 h-8 text-red-500 animate-pulse" />
          </div>
        </motion.div>

        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-2 mb-5"
        >
          <span className="w-6 h-px bg-red-500" />
          <span className="text-red-500 text-xs font-bold tracking-[0.3em] uppercase">
            Let's Build Something Smarter
          </span>
          <span className="w-6 h-px bg-red-500" />
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading font-bold text-4xl md:text-6xl text-white leading-tight mb-6"
        >
          Ready to
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-400">
            {" "}
            Automate?
          </span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-gray-400 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10"
        >
          From Beckhoff automation products to intelligent control systems, we
          deliver solutions that move your industry forward.
          <span className="text-gray-200">
            {" "}
            Your trusted automation partner in Egypt.
          </span>
        </motion.p>

        {/* Blob Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap justify-center items-center gap-5"
        >
          <BlobButton to="/contact" variant="primary">
            Get In Touch <ArrowRight className="w-4 h-4" />
          </BlobButton>

          <BlobButton to="/projects" variant="secondary">
            <Cpu className="w-4 h-4" /> View Our Projects
          </BlobButton>
        </motion.div>

        {/* Bottom status */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 flex items-center justify-center gap-3 text-[10px] tracking-[0.25em] uppercase text-gray-500"
        >
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Engineering The Future • East New Technology
        </motion.div>
      </div>
    </section>
  );
}
