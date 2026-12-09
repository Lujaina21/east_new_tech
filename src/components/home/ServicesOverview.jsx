// import React from "react";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { Cpu, Code2, Network, Wrench, ArrowRight } from "lucide-react";

// const services = [
//   {
//     icon: Cpu,
//     title: "Beckhoff Hardware",
//     desc: "Full range of Beckhoff automation hardware including Industrial PCs, I/O modules, drives, and motion systems.",
//     link: "/technology/beckhoff",
//     color: "text-signal-red",
//   },
//   {
//     icon: Code2,
//     title: "TwinCAT Software",
//     desc: "Complete automation software suite for PLC, motion control, HMI, and IoT integration on one platform.",
//     link: "/technology/twincat",
//     color: "text-signal-red",
//   },
//   {
//     icon: Network,
//     title: "EtherCAT Network",
//     desc: "Ultra-fast industrial Ethernet technology with real-time capabilities and universal device connectivity.",
//     link: "/technology/ethercat",
//     color: "text-status-yellow",
//   },
//   {
//     icon: Wrench,
//     title: "Custom Solutions",
//     desc: "LV control panels, SCADA systems, and IoT solutions tailored for water treatment, industry, and infrastructure.",
//     link: "/technology/solutions",
//     color: "text-signal-red",
//   },
// ];

// export default function ServicesOverview() {
//   return (
//     <section className="bg-industrial-grey py-20 md:py-28">
//       <div className="max-w-7xl mx-auto px-4 lg:px-8">
//         <div className="mb-12">
//           <span className="font-mono text-xs text-signal-red tracking-widest uppercase">
//             Technology Stack
//           </span>
//           <h2 className="font-heading font-bold text-3xl md:text-4xl text-text-primary mt-2">
//             Complete Automation Ecosystem
//           </h2>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {services.map((s, i) => (
//             <motion.div
//               key={s.title}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: i * 0.1 }}
//             >
//               <Link
//                 to={s.link}
//                 className="block bg-white rounded-sm border border-gray-200 p-6 h-full hover:shadow-lg hover:border-signal-red/30 transition-all group"
//               >
//                 <s.icon className={`w-8 h-8 ${s.color} mb-4`} />
//                 <h3 className="font-heading font-semibold text-lg text-text-primary mb-2">
//                   {s.title}
//                 </h3>
//                 <p className="text-sm text-gray-500 leading-relaxed mb-4">
//                   {s.desc}
//                 </p>
//                 <span className="flex items-center gap-1 text-sm font-medium text-signal-red group-hover:gap-2 transition-all">
//                   Learn More <ArrowRight className="w-4 h-4" />
//                 </span>
//               </Link>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Code2, Network, Wrench, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Cpu,
    title: "Beckhoff Hardware",
    desc: "Full range of Beckhoff automation hardware including Industrial PCs, I/O modules, drives, and motion systems.",
    link: "/technology/beckhoff",
    accent: "text-signal-red",
    accentBg: "bg-signal-red",
  },
  {
    icon: Code2,
    title: "TwinCAT Software",
    desc: "Complete automation software suite for PLC, motion control, HMI, and IoT integration on one platform.",
    link: "/technology/twincat",
    accent: "text-signal-red",
    accentBg: "bg-signal-red",
  },
  {
    icon: Network,
    title: "EtherCAT Network",
    desc: "Ultra-fast industrial Ethernet technology with real-time capabilities and universal device connectivity.",
    link: "/technology/ethercat",
    accent: "text-signal-red",
    accentBg: "bg-signal-red",
  },
  {
    icon: Wrench,
    title: "Custom Solutions",
    desc: "LV control panels, SCADA systems, and IoT solutions tailored for water treatment, industry, and infrastructure.",
    link: "/technology/solutions",
    accent: "text-signal-red",
    accentBg: "bg-signal-red",
  },
];

const EASE = [0.16, 1, 0.3, 1];

export default function ServicesOverview() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-industrial-grey py-20 md:py-28">
      {/* soft background grid + glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-signal-red/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-14"
        >
          <div className="flex items-center gap-3">
            <motion.span
              initial={reduceMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
              style={{ transformOrigin: "left" }}
              className="block h-[2px] w-10 bg-signal-red"
            />
            <span className="font-mono text-xs text-signal-red tracking-widest uppercase">
              Technology Stack
            </span>
          </div>
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-text-primary mt-4 leading-[1.05]">
            Complete Automation
            <br className="hidden md:block" /> Ecosystem
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={reduceMotion ? false : { opacity: 0, scaleY: 0 }}
              whileInView={{ opacity: 1, scaleY: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
              style={{ transformOrigin: "bottom" }}
              className="h-full"
            >
              <Link
                to={s.link}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white/90 p-7 shadow-soft backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-transparent hover:shadow-lift"
              >
                {/* top accent line that sweeps in on hover */}
                <span
                  className={`absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 ${s.accentBg} transition-transform duration-500 ease-out group-hover:scale-x-100`}
                />
                {/* corner glow */}
                <span className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-signal-red/0 blur-2xl transition-colors duration-500 group-hover:bg-signal-red/15" />

                {/* big faint index number */}
                <span className="absolute right-5 top-4 select-none font-heading text-6xl font-extrabold leading-none text-gray-900/[0.04] transition-all duration-500 group-hover:-translate-y-1 group-hover:text-gray-900/[0.08]">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div
                  className={`relative mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gray-100 ${s.accent} transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-gray-800 group-hover:text-white`}
                >
                  <s.icon className="h-7 w-7" />
                </div>

                <h3 className="relative mb-2 font-heading text-xl font-semibold text-text-primary">
                  {s.title}
                </h3>
                <p className="relative mb-6 flex-1 text-sm leading-relaxed text-gray-500">
                  {s.desc}
                </p>

                <span className="relative flex items-center gap-2 text-sm font-medium text-signal-red">
                  Learn More
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
