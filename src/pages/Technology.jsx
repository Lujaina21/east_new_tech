import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Cpu,
  Code2,
  Network,
  Wrench,
  ArrowUpRight,
  ExternalLink,
  ArrowRight,
  Layers,
} from "lucide-react";

const EASE = [0.16, 1, 0.3, 1];

const techAreas = [
  {
    icon: Cpu,
    number: "01",
    title: "Beckhoff",
    subtitle: "Automation Hardware",
    desc: "World-class Industrial PCs, I/O systems, drive technology, and motion control — the foundation of modern automation.",
    link: "/technology/beckhoff",
    image:
      "https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/11eeb5851_embedded-pc_anschluss.png",
  },
  {
    icon: Code2,
    number: "02",
    title: "TwinCAT",
    subtitle: "Software Platform",
    desc: "The integrated engineering and runtime platform that transforms any PC into a real-time controller.",
    link: "/technology/twincat",
    image:
      "https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/cf43a197d_slider_tc3_engineering.png",
  },
  {
    icon: Network,
    number: "03",
    title: "EtherCAT",
    subtitle: "Fieldbus Technology",
    desc: "The fastest industrial Ethernet technology worldwide — open, high-performance, and used by thousands of companies.",
    link: "/technology/ethercat",
    image:
      "https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/307028fb8_generated_bac9ef31.png",
  },
  {
    icon: Wrench,
    number: "04",
    title: "Our Solutions",
    subtitle: "System Integration",
    desc: "Custom LV control panels, SCADA systems, and IoT solutions for water treatment, industry, and critical infrastructure.",
    link: "/technology/solutions",
    image:
      "https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/822c3d03b_generated_d4f2061f.png",
  },
];

const resources = [
  { label: "Beckhoff Global", url: "https://www.beckhoff.com" },
  { label: "TwinCAT", url: "https://www.beckhoff.com/twincat" },
  { label: "EtherCAT Technology Group", url: "https://www.ethercat.org" },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

export default function Technology() {
  return (
    <main className="bg-industrial-grey overflow-hidden">
      {/* HERO */}
      <section className="relative bg-[#151515] min-h-[530px] flex items-center overflow-hidden">
        {/* Background decoration */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "65px 65px",
          }}
        />

        <div className="absolute right-[-120px] top-[-150px] w-[550px] h-[550px] rounded-full border border-white/[0.06]" />
        <div className="absolute right-[-30px] top-[-60px] w-[370px] h-[370px] rounded-full border border-white/[0.06]" />

        <motion.div
          className="absolute right-[10%] bottom-[-180px] w-[400px] h-[400px] rounded-full bg-red-600/15 blur-[120px]"
          animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 lg:px-8 py-24 md:py-32">
          <div className="grid lg:grid-cols-[1.3fr_0.7fr] items-center gap-12">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.15 } },
              }}
            >
              <motion.div
                variants={reveal}
                className="flex items-center gap-3 mb-7"
              >
                <span className="w-10 h-[2px] bg-signal-red" />
                <span className="font-mono text-xs text-signal-red uppercase tracking-[0.25em]">
                  Technology Matrix
                </span>
              </motion.div>

              <motion.h1
                variants={reveal}
                className="font-heading font-bold text-5xl md:text-7xl lg:text-[82px] leading-[1.02] tracking-tight text-white"
              >
                Engineering
                <br />
                <span className="text-signal-red">Possibilities.</span>
              </motion.h1>

              <motion.p
                variants={reveal}
                className="mt-7 text-gray-400 text-base md:text-lg leading-relaxed max-w-xl"
              >
                A complete automation ecosystem from hardware to software,
                connected by the world's fastest fieldbus — all backed by East
                New Technology's local expertise.
              </motion.p>

              <motion.div variants={reveal} className="mt-9">
                <a
                  href="#technology"
                  className="inline-flex items-center gap-4 text-white text-sm font-semibold group"
                >
                  Explore our technologies
                  <span className="w-10 h-10 border border-white/20 flex items-center justify-center group-hover:bg-signal-red group-hover:border-signal-red transition-all duration-300">
                    <ArrowRight size={17} />
                  </span>
                </a>
              </motion.div>
            </motion.div>

            {/* Decorative technology composition */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: EASE }}
              className="hidden lg:flex justify-center"
            >
              <div className="relative w-[330px] h-[330px] flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 35,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 rounded-full border border-dashed border-white/15"
                />

                <div className="absolute inset-7 rounded-full border border-white/10" />

                <div className="absolute inset-[65px] rounded-full bg-gradient-to-br from-red-600/20 to-transparent border border-red-500/20 flex items-center justify-center">
                  <div className="w-28 h-28 bg-[#202020] border border-white/10 flex items-center justify-center shadow-2xl">
                    <Layers
                      size={54}
                      strokeWidth={1}
                      className="text-signal-red"
                    />
                  </div>
                </div>

                {[
                  { icon: Cpu, x: "0%", y: "40%" },
                  { icon: Code2, x: "40%", y: "0%" },
                  { icon: Network, x: "80%", y: "40%" },
                  { icon: Wrench, x: "40%", y: "80%" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-12 h-12 bg-[#242424] border border-white/15 flex items-center justify-center text-white"
                    style={{ left: item.x, top: item.y }}
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 3 + i * 0.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.2,
                    }}
                  >
                    <item.icon size={20} />
                  </motion.div>
                ))}

                <span className="absolute bottom-[-25px] font-mono text-[10px] text-gray-500 tracking-[0.3em]">
                  INTEGRATED AUTOMATION ECOSYSTEM
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-signal-red to-transparent" />
      </section>

      {/* TECHNOLOGY SHOWCASE */}
      <section id="technology" className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          {/* Section heading */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          >
            <div>
              <span className="font-mono text-xs text-signal-red uppercase tracking-[0.2em]">
                What drives us
              </span>
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-text-primary mt-3">
                Our Technology
                <span className="text-signal-red">.</span>
              </h2>
              <p className="text-gray-500 mt-4 max-w-xl leading-relaxed">
                The technologies and engineering expertise behind every solution
                we deliver.
              </p>
            </div>

            <span className="font-mono text-xs text-gray-400 tracking-widest">
              04 TECHNOLOGY AREAS
            </span>
          </motion.div>

          {/* 2x2 GRID */}
          <div className="grid md:grid-cols-2 gap-6">
            {techAreas.map((area, i) => (
              <motion.div
                key={area.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={reveal}
                transition={{ delay: (i % 2) * 0.12 }}
              >
                <Link
                  to={area.link}
                  className="group relative block h-[420px] md:h-[460px] overflow-hidden bg-[#181818]"
                >
                  {/* Background image */}
                  <motion.img
                    src={area.image}
                    alt={area.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-65"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 1, ease: EASE }}
                  />

                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10 group-hover:from-black/90 transition-all duration-500" />

                  {/* Hover red tint */}
                  <div className="absolute inset-0 bg-red-700/0 group-hover:bg-red-700/10 transition-all duration-500" />

                  {/* Top information */}
                  <div className="absolute top-0 left-0 w-full p-7 md:p-9 flex justify-between items-start">
                    <div>
                      <span className="font-mono text-xs tracking-[0.2em] text-white/60">
                        TECHNOLOGY / {area.number}
                      </span>

                      <div className="w-10 h-[2px] bg-signal-red mt-4 group-hover:w-20 transition-all duration-500" />
                    </div>

                    <div className="w-12 h-12 border border-white/30 flex items-center justify-center text-white group-hover:bg-signal-red group-hover:border-signal-red transition-all duration-300">
                      <area.icon size={21} />
                    </div>
                  </div>

                  {/* Bottom information */}
                  <div className="absolute bottom-0 left-0 w-full p-7 md:p-9">
                    <span className="font-mono text-[11px] text-signal-red uppercase tracking-[0.2em]">
                      {area.subtitle}
                    </span>

                    <h3 className="font-heading font-bold text-3xl md:text-4xl text-white mt-3 mb-4 group-hover:translate-x-2 transition-transform duration-500">
                      {area.title}
                    </h3>

                    <p className="text-gray-300 text-sm leading-relaxed max-w-md">
                      {area.desc}
                    </p>

                    <div className="flex items-center justify-between mt-7 pt-5 border-t border-white/20">
                      <span className="flex items-center gap-3 text-white text-sm font-semibold">
                        Explore Technology
                        <ArrowUpRight
                          size={17}
                          className="text-signal-red group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                        />
                      </span>

                      <span className="font-mono text-xs text-white/40">
                        {area.number} / 04
                      </span>
                    </div>
                  </div>

                  {/* Hover border */}
                  <div className="absolute inset-0 border border-transparent group-hover:border-signal-red/70 transition-colors duration-500 pointer-events-none" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFICIAL RESOURCES */}
      <section className="relative bg-[#171717] py-20 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-white/10" />

        <div className="absolute right-0 bottom-[-150px] w-[350px] h-[350px] rounded-full bg-red-600/10 blur-[110px]" />

        <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-10"
          >
            <div className="max-w-lg">
              <span className="font-mono text-xs text-signal-red uppercase tracking-[0.2em]">
                Beyond our ecosystem
              </span>

              <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mt-4">
                Official Technology
                <br />
                <span className="text-gray-500">Resources.</span>
              </h2>

              <p className="text-gray-400 text-sm leading-relaxed mt-5">
                Discover more about the technologies shaping the future of
                industrial automation.
              </p>
            </div>

            <div className="flex flex-col w-full lg:max-w-[480px]">
              {resources.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.5 }}
                  className="flex items-center justify-between py-6 border-b border-white/15 text-gray-300 hover:text-white group transition-colors"
                >
                  <div className="flex items-center gap-5">
                    <span className="font-mono text-xs text-signal-red">
                      0{i + 1}
                    </span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>

                  <ExternalLink
                    size={17}
                    className="text-gray-500 group-hover:text-signal-red group-hover:-translate-y-1 group-hover:translate-x-1 transition-all"
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
