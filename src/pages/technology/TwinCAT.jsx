
import React from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  Layers,
  Zap,
  Globe,
  Sparkles,
  Code2,
  ArrowUpRight,
  Cpu,
  Workflow,
  Gauge,
} from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1];

const features = [
  {
    icon: Layers,
    title: 'All-in-One Platform',
    desc: 'PLC, motion, HMI, IoT, vision, and safety — all in a single integrated software environment.',
  },
  {
    icon: Code2,
    title: 'IEC 61131-3 & C++',
    desc: 'Program in Structured Text, Ladder Diagram, or C/C++ — with seamless integration between all languages.',
  },
  {
    icon: Zap,
    title: 'Real-Time Performance',
    desc: 'Transforms any standard PC into a high-performance real-time controller with microsecond cycle times.',
  },
  {
    icon: Globe,
    title: 'IoT & Cloud Ready',
    desc: 'Native support for MQTT, OPC UA, HTTP/REST, and cloud connectivity for Industry 4.0 applications.',
  },
];

const whatsNew = [
  {
    number: '01',
    title: 'TwinCAT Chat',
    desc: 'AI-powered engineering assistant that helps write PLC code, debug, and optimize automation projects.',
  },
  {
    number: '02',
    title: 'TwinCAT Machine Learning',
    desc: 'Integrate trained ML models directly into the real-time control cycle for predictive maintenance and quality control.',
  },
  {
    number: '03',
    title: 'TwinCAT Vision',
    desc: 'Real-time image processing integrated directly into the automation platform — no external PC needed.',
  },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

// Same blob button structure used on the Beckhoff page
function BlobButton({ href, variant = 'primary', children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`blob-btn blob-btn--${variant}`}
    >
      <span className="blob-btn__label relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>

      <span className="blob-btn__inner">
        <span className="blob-btn__blobs">
          <span className="blob-btn__blob" />
          <span className="blob-btn__blob" />
          <span className="blob-btn__blob" />
          <span className="blob-btn__blob" />
        </span>
      </span>
    </a>
  );
}

export default function TwinCAT() {
  return (
    <main className="overflow-hidden bg-[#111111]">

      {/* SVG filter required for the blob button effect */}
      <svg className="absolute w-0 h-0" aria-hidden="true">
        <defs>
          <filter id="blob-goo">
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation="10"
              result="blur"
            />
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

      {/* HERO */}
      <section className="relative isolate bg-[#151515] pt-20 pb-24 lg:pt-28 lg:pb-32">
        {/* Background grid */}
        <div
          className="absolute inset-0 -z-10 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.25) 1px, transparent 1px)',
            backgroundSize: '55px 55px',
          }}
        />

        {/* Red glow */}
        <motion.div
          className="absolute -top-32 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-red-600/10 blur-[140px]"
          animate={{
            opacity: [0.35, 0.65, 0.35],
            scale: [1, 1.15, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

            {/* Hero content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              <motion.div variants={reveal} className="flex items-center gap-3 mb-7">
                <span className="h-px w-8 bg-signal-red" />
                <span className="font-mono text-xs text-signal-red tracking-[0.25em] uppercase">
                  Technology / TwinCAT
                </span>
              </motion.div>

              <motion.h1
                variants={reveal}
                className="font-heading font-bold text-5xl md:text-6xl xl:text-7xl text-white leading-[1.05] mb-7"
              >
                Twin<span className="text-signal-red">CAT</span>
                <span className="text-gray-500"> 3.</span>
                <span className="block text-gray-400 text-3xl md:text-4xl mt-4 font-medium">
                  The Automation Platform
                </span>
              </motion.h1>

              <motion.p
                variants={reveal}
                className="text-gray-400 text-base md:text-lg leading-relaxed mb-5 max-w-xl"
              >
                TwinCAT (The Windows Control and Automation Technology) transforms any compatible PC
                into a real-time controller with multi-PLC system, NC axis control, programming environment,
                and operating station. The integrated development environment is based on Microsoft Visual Studio.
              </motion.p>

              <motion.p
                variants={reveal}
                className="text-gray-500 text-sm md:text-base leading-relaxed mb-9 max-w-xl"
              >
                With TwinCAT, Beckhoff offers one software platform for all engineering and runtime tasks —
                from simple PLC applications to complex multi-axis motion control with integrated safety,
                vision, and IoT connectivity.
              </motion.p>

              <motion.div variants={reveal}>
                <BlobButton href="https://www.beckhoff.com/twincat">
                  Explore TwinCAT
                  <ExternalLink className="w-4 h-4" />
                </BlobButton>
              </motion.div>
            </motion.div>

            {/* Hero image */}
            <motion.div
              initial={{ opacity: 0, x: 45, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 1, ease: EASE, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-signal-red/10 blur-3xl rounded-full" />

              <div className="relative border border-white/10 bg-[#1b1b1b] p-2 rounded-sm">
                <div className="absolute top-0 left-0 w-20 h-[2px] bg-signal-red z-10" />
                <div className="absolute top-0 left-0 w-[2px] h-20 bg-signal-red z-10" />

                <img
                  src="https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/cf43a197d_slider_tc3_engineering.png"
                  alt="TwinCAT software engineering environment"
                  className="w-full h-[300px] lg:h-[440px] object-cover"
                />

                <div className="absolute bottom-2 left-2 right-2 bg-[#111111]/90 backdrop-blur-sm border-t border-white/10 px-5 py-4 flex items-center justify-between">
                  <div>
                    <span className="block text-white text-sm font-semibold">
                      TwinCAT 3 Engineering
                    </span>
                    <span className="text-gray-500 text-xs font-mono">
                      INTEGRATED AUTOMATION SOFTWARE
                    </span>
                  </div>
                  <Cpu className="w-6 h-6 text-signal-red" />
                </div>
              </div>

              {/* Decorative corner */}
              <div className="absolute -bottom-5 -right-5 w-24 h-24 border-r border-b border-signal-red/50 -z-10" />
            </motion.div>
          </div>

          {/* Bottom technical labels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="mt-20 pt-7 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { icon: Workflow, label: 'PLC & Motion Control' },
              { icon: Code2, label: 'Integrated Engineering' },
              { icon: Gauge, label: 'Real-Time Performance' },
              { icon: Globe, label: 'Industry 4.0 Ready' },
            ].map((item, i) => (
              <div key={item.label} className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-signal-red shrink-0" />
                <span className="text-gray-400 text-xs md:text-sm font-mono">
                  {item.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="relative bg-[#eeeeee] py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="mb-14"
          >
            <motion.span
              variants={reveal}
              className="font-mono text-xs text-signal-red tracking-[0.25em] uppercase"
            >
              Key Advantages
            </motion.span>

            <motion.div
              variants={reveal}
              className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mt-3"
            >
              <h2 className="font-heading font-bold text-4xl md:text-5xl text-[#171717]">
                Why TwinCAT<span className="text-signal-red">?</span>
              </h2>
              <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
                One integrated platform connecting engineering, automation, and intelligent control.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                variants={reveal}
                whileHover={{ y: -7 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="group relative bg-white border border-gray-200 p-8 lg:p-10 overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-0 h-[3px] bg-signal-red group-hover:w-full transition-all duration-500" />

                <div className="flex items-start justify-between mb-8">
                  <div className="w-14 h-14 flex items-center justify-center bg-red-50 border border-red-100">
                    <feature.icon className="w-7 h-7 text-signal-red" />
                  </div>
                  <span className="font-mono text-xs text-gray-300">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-xl text-[#171717] mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed max-w-lg">
                  {feature.desc}
                </p>

                <div className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHAT'S NEW */}
      <section className="relative bg-[#151515] py-24 lg:py-28 overflow-hidden">
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-red-600/[0.06] blur-[130px] rounded-full" />

        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="mb-16"
          >
            <motion.div variants={reveal} className="flex items-center gap-3 mb-4">
              <Sparkles className="w-4 h-4 text-signal-red" />
              <span className="font-mono text-xs text-signal-red tracking-[0.25em] uppercase">
                What's New
              </span>
            </motion.div>

            <motion.h2
              variants={reveal}
              className="font-heading font-bold text-4xl md:text-5xl text-white"
            >
              Latest <span className="text-signal-red">Innovations</span>
            </motion.h2>

            <motion.p
              variants={reveal}
              className="text-gray-500 mt-5 max-w-xl leading-relaxed"
            >
              Extending automation with intelligent tools, machine learning, and integrated vision technology.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {whatsNew.map((item) => (
              <motion.div
                key={item.title}
                variants={reveal}
                className="group relative border-t border-white/15 pt-7 hover:border-signal-red transition-colors duration-500"
              >
                <div className="flex items-center justify-between mb-10">
                  <span className="font-mono text-sm text-signal-red">
                    / {item.number}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-gray-600 group-hover:text-signal-red group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                </div>

                <h3 className="font-heading font-semibold text-xl text-white mb-4 group-hover:text-signal-red transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.desc}
                </p>

                <div className="mt-8 h-[2px] w-0 bg-signal-red group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-signal-red py-16">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div>
            <span className="font-mono text-xs text-white/70 tracking-[0.2em] uppercase">
              Beckhoff Automation
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mt-2">
              Ready to explore TwinCAT?
            </h2>
          </div>

          <a
            href="https://www.beckhoff.com/twincat"
            target="_blank"
            rel="noopener noreferrer"
            className="blob-btn blob-btn--secondary"
          >
            <span className="blob-btn__label relative z-10 flex items-center justify-center gap-2">
              Discover More
              <ExternalLink className="w-4 h-4" />
            </span>
            <span className="blob-btn__inner">
              <span className="blob-btn__blobs">
                <span className="blob-btn__blob" />
                <span className="blob-btn__blob" />
                <span className="blob-btn__blob" />
                <span className="blob-btn__blob" />
              </span>
            </span>
          </a>
        </motion.div>
      </section>
    </main>
  );
}
