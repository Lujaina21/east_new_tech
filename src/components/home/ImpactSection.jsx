// import React from 'react';
// import { motion } from 'framer-motion';

// export default function ImpactSection() {
//   return (
//     <section className="relative overflow-hidden">
//       <div className="absolute inset-0">
//         <img
//           src="https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/4e9b68066_generated_f7e84957.png"
//           alt="Aerial view of Cairo water treatment plant"
//           className="w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-gray-700/55 backdrop-blur-[2px]" />
//       </div>
      
//       <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-24 md:py-32">
//         <motion.div
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 1 }}
//           className="text-center"
//         >
//           <span className="font-mono text-xs text-signal-red tracking-widest uppercase mb-4 block">
//             Cairo Water Company Partnership
//           </span>
//           <h2 className="font-heading font-black text-5xl md:text-7xl lg:text-[120px] text-white leading-none mb-4">
//             2.5 <span className="text-signal-red">MILLION</span>
//           </h2>
//           <p className="font-mono text-lg md:text-xl text-gray-300 mb-2">
//             M³/DAY OF DRINKING WATER
//           </p>
//           <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed mt-6">
//             Since 2014, East New Technology has been the backbone of Cairo's drinking water infrastructure, 
//             dominating 55% of all produced drinking water by Cairo Water Company and powering 100% of the 
//             IoT Smart Water Network project.
//           </p>
//         </motion.div>
//       </div>
//     </section>
//   );
// }








import React, { useEffect, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { useRef } from 'react';

function Counter({ value, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const count = useMotionValue(0);
  const spring = useSpring(count, {
    stiffness: 35,
    damping: 20
  });

  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (isInView) count.set(value);
  }, [isInView, value, count]);

  useEffect(() => {
    return spring.on('change', (latest) => {
      setDisplay(latest.toFixed(1));
    });
  }, [spring]);

  return (
    <span ref={ref}>
      {display}{suffix}
    </span>
  );
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

export default function ImpactSection() {
  return (
    <section className="relative min-h-[650px] flex items-center overflow-hidden bg-[#101820]">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/4e9b68066_generated_f7e84957.png"
          alt="Cairo water treatment plant"
          className="w-full h-full object-cover scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#101820]/95 via-[#101820]/75 to-[#101820]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101820]/80 via-transparent to-[#101820]/30" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-1 h-full bg-signal-red" />

      <motion.div
        animate={{ y: [0, -25, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-[15%] w-40 h-40 rounded-full border border-red-500/20"
      />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-10 right-10 w-64 h-64 rounded-full border border-white/10 border-dashed"
      />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-12 py-28">

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid lg:grid-cols-12 gap-12 items-center"
        >

          {/* Left content */}
          <div className="lg:col-span-7">

            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-8">
              <span className="w-10 h-[2px] bg-signal-red" />
              <span className="font-mono text-xs tracking-[0.3em] uppercase text-red-400">
                Our Impact / Cairo Water Company
              </span>
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="font-heading font-black text-6xl md:text-8xl lg:text-[110px] leading-[0.9] text-white tracking-tight"
            >
              2.5
              <span className="text-signal-red">M</span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="font-heading font-bold text-xl md:text-2xl text-white mt-5 tracking-wider"
            >
              M³ / DAY
              <span className="text-gray-400 font-normal text-base ml-3">
                DRINKING WATER
              </span>
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-gray-300 max-w-xl text-sm md:text-base leading-8 mt-8"
            >
              Since 2014, East New Technology has been a driving force
              behind Cairo's drinking water infrastructure, contributing
              to 55% of drinking water production by Cairo Water Company
              and powering 100% of the IoT Smart Water Network project.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-10 flex items-center gap-4"
            >
              <span className="w-2 h-2 bg-signal-red rounded-full animate-pulse" />
              <span className="font-mono text-xs text-gray-400 tracking-widest uppercase">
                Engineering a smarter water future
              </span>
            </motion.div>
          </div>

          {/* Right statistics */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">

            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.03, x: -5 }}
              className="p-7 md:p-9 rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-xl"
            >
              <p className="font-mono text-xs tracking-[0.2em] text-gray-400 uppercase">
                Water Production Contribution
              </p>

              <div className="flex items-end gap-2 mt-4">
                <span className="text-5xl md:text-6xl font-black text-white">
                  <Counter value={55} suffix="%" />
                </span>
                <span className="text-red-400 text-sm mb-3">CWC</span>
              </div>

              <div className="w-full h-1 bg-white/10 mt-6 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '55%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.8, delay: 0.5 }}
                  className="h-full bg-signal-red rounded-full"
                />
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.03, x: -5 }}
              className="p-7 md:p-9 rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-xl"
            >
              <p className="font-mono text-xs tracking-[0.2em] text-gray-400 uppercase">
                IoT Smart Water Network
              </p>

              <div className="flex items-end gap-2 mt-4">
                <span className="text-5xl md:text-6xl font-black text-white">
                  <Counter value={100} suffix="%" />
                </span>
                <span className="text-red-400 text-sm mb-3">PROJECT</span>
              </div>

              <div className="w-full h-1 bg-white/10 mt-6 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, delay: 0.5 }}
                  className="h-full bg-signal-red rounded-full"
                />
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex items-center justify-between px-2 pt-3"
            >
              <span className="font-mono text-xs text-gray-500 tracking-widest uppercase">
                EST. PARTNERSHIP
              </span>
              <span className="font-mono text-sm text-white">
                <span className="text-signal-red">●</span> 2014 — PRESENT
              </span>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
