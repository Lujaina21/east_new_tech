
import React from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  Globe2,
  Timer,
  Users,
  TrendingUp,
  Network,
  ArrowUpRight,
  Zap,
  Cable,
  ShieldCheck,
  Activity,
  Check
} from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1];

const stats = [
  { value: '7,000+', label: 'Member Companies', icon: Users },
  { value: '100 μs', label: 'Cycle Time for 1,000 I/Os', icon: Timer },
  { value: '#1', label: 'Industrial Ethernet Worldwide', icon: TrendingUp },
  { value: '65+', label: 'Countries Represented', icon: Globe2 },
];

const advantages = [
  {
    title: 'Unmatched Speed',
    desc: 'EtherCAT processes 1,000 distributed I/Os in just 30 μs — faster than any other fieldbus.',
    icon: Zap,
    number: '01'
  },
  {
    title: 'Simple Cabling',
    desc: 'Standard Ethernet cables with no switches, hubs, or special infrastructure needed.',
    icon: Cable,
    number: '02'
  },
  {
    title: 'Open Standard',
    desc: 'IEC 61158 standardized. The EtherCAT Technology Group ensures openness and interoperability.',
    icon: Globe2,
    number: '03'
  },
  {
    title: 'Flexible Topology',
    desc: 'Line, tree, star, or mixed — any topology is supported without performance loss.',
    icon: Network,
    number: '04'
  },
  {
    title: 'Bandwidth Efficient',
    desc: 'Processing on the fly means near-100% bandwidth utilization with minimal overhead.',
    icon: Activity,
    number: '05'
  },
  {
    title: 'Built-in Diagnostics',
    desc: 'Integrated diagnostic functions locate errors to the exact cable or device — no downtime guessing.',
    icon: ShieldCheck,
    number: '06'
  },
];

const whatsNew = [
  {
    title: 'EtherCAT G',
    desc: 'Next-generation gigabit EtherCAT for bandwidth-intensive applications like vision and condition monitoring.',
    tag: 'GIGABIT PERFORMANCE',
    number: '01'
  },
  {
    title: 'EtherCAT P',
    desc: 'One Cable Automation: Power and data on a single standard Ethernet cable.',
    tag: 'ONE CABLE AUTOMATION',
    number: '02'
  },
  {
    title: 'Safety over EtherCAT',
    desc: 'Integrated functional safety (SIL 3 / PL e) without dedicated safety cabling.',
    tag: 'INTEGRATED SAFETY',
    number: '03'
  },
];

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE }
  }
};

function BlobButton({ href, children, variant = 'primary', className = '' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`blob-btn blob-btn--${variant} ${className}`}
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

export default function EtherCAT() {
  return (
    <main className="bg-[#111111] overflow-hidden">

      {/* Blob filter */}
      <svg className="absolute w-0 h-0" aria-hidden="true">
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

      {/* HERO */}
      <section className="relative min-h-[650px] flex items-center bg-[#111111] overflow-hidden">

        {/* Background effects */}
        <div className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }}
        />

        <motion.div
          className="absolute -top-40 -right-32 w-[550px] h-[550px] rounded-full bg-signal-red/10 blur-[130px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.div
          className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-signal-red/60 to-transparent"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
        />

        {/* Animated data traces */}
        <div className="absolute top-[28%] left-0 w-full h-px overflow-hidden opacity-30">
          <motion.div
            className="w-1/3 h-full bg-gradient-to-r from-transparent via-signal-red to-transparent"
            animate={{ x: ['-100%', '400%'] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
          />
        </div>

        <div className="absolute bottom-[30%] left-0 w-full h-px overflow-hidden opacity-20">
          <motion.div
            className="w-1/4 h-full bg-gradient-to-r from-transparent via-signal-red to-transparent"
            animate={{ x: ['400%', '-100%'] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8 py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

            {/* Hero content */}
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-px bg-signal-red" />
                <span className="font-mono text-xs text-signal-red tracking-[0.25em] uppercase">
                  Technology / EtherCAT
                </span>
              </div>

              <h1 className="font-heading font-bold text-5xl md:text-7xl text-white leading-[1.05] mb-7">
                Ether
                <span className="text-signal-red">CAT</span>
                <span className="block text-gray-500 text-2xl md:text-3xl font-medium mt-4">
                  Real-time. Reliable. Connected.
                </span>
              </h1>

              <p className="text-gray-400 text-lg leading-relaxed mb-5 max-w-xl">
                EtherCAT (Ethernet for Control Automation Technology) is the open, high-performance
                Ethernet fieldbus system. The EtherCAT protocol, developed by Beckhoff, is the fastest
                industrial Ethernet technology and is an IEC standard (IEC 61158).
              </p>

              <p className="text-gray-500 leading-relaxed mb-9 max-w-xl">
                With processing on the fly, EtherCAT achieves outstanding network performance —
                making it the technology of choice for demanding real-time applications worldwide.
              </p>

              <BlobButton
                href="https://www.ethercat.org"
                variant="primary"
                className="inline-flex"
              >
                Visit ETG Group
                <ExternalLink className="w-4 h-4" />
              </BlobButton>
            </motion.div>

            {/* Hero image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: EASE }}
              className="relative"
            >
              <div className="absolute -inset-3 border border-signal-red/20 translate-x-3 translate-y-3" />

              <div className="relative overflow-hidden border border-white/10 bg-[#1a1a1a]">
                <img
                  src="https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/307028fb8_generated_bac9ef31.png"
                  alt="EtherCAT network visualization"
                  className="w-full h-[300px] lg:h-[430px] object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent" />

                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-signal-red">
                      INDUSTRIAL ETHERNET
                    </span>
                    <p className="text-white font-heading font-semibold text-lg mt-1">
                      High-performance communication
                    </p>
                  </div>
                  <div className="w-10 h-10 border border-white/20 flex items-center justify-center bg-black/30">
                    <Network className="w-5 h-5 text-signal-red" />
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-signal-red" />
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-signal-red" />
            </motion.div>

          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative bg-[#191919] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6, borderColor: 'rgba(220,38,38,0.5)' }}
                className="group relative text-center p-6 bg-white/[0.025] border border-white/10 transition-colors duration-300"
              >
                <div className="w-10 h-10 mx-auto mb-4 flex items-center justify-center bg-signal-red/10 border border-signal-red/20">
                  <stat.icon className="w-5 h-5 text-signal-red" />
                </div>

                <span className="block font-heading font-bold text-2xl md:text-3xl text-white">
                  {stat.value}
                </span>

                <span className="block font-mono text-[10px] md:text-xs text-gray-500 tracking-wider mt-2 uppercase">
                  {stat.label}
                </span>

                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-signal-red group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className="relative py-24 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-signal-red" />
              <span className="font-mono text-xs text-signal-red tracking-[0.2em] uppercase">
                Key Advantages
              </span>
            </div>

            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <h2 className="font-heading font-bold text-3xl md:text-5xl text-white">
                Why <span className="text-signal-red">EtherCAT?</span>
              </h2>
              <p className="text-gray-500 max-w-md text-sm leading-relaxed">
                Designed for demanding real-time automation, delivering speed, flexibility, and reliable communication.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {advantages.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: i * 0.08, ease: EASE }}
                whileHover={{ y: -7 }}
                className="group relative p-7 bg-[#1a1a1a] border border-white/10 hover:border-signal-red/40 transition-colors duration-300 overflow-hidden"
              >
                <span className="absolute top-5 right-6 font-mono text-xs text-white/15 group-hover:text-signal-red/50 transition-colors">
                  {item.number}
                </span>

                <div className="w-12 h-12 flex items-center justify-center bg-signal-red/10 border border-signal-red/20 mb-6 group-hover:bg-signal-red transition-colors duration-300">
                  <item.icon className="w-5 h-5 text-signal-red group-hover:text-white transition-colors" />
                </div>

                <h3 className="font-heading font-semibold text-xl text-white mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.desc}
                </p>

                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-signal-red group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT'S NEW */}
      <section className="relative py-24 bg-[#191919] border-t border-white/5 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-signal-red/[0.04] blur-[100px] rounded-full" />

        <div className="relative max-w-7xl mx-auto px-4 lg:px-8">

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14"
          >
            <div className="flex items-center gap-3 mb-4">
              <Network className="w-4 h-4 text-signal-red" />
              <span className="font-mono text-xs text-signal-red tracking-[0.2em] uppercase">
                What's New
              </span>
            </div>

            <h2 className="font-heading font-bold text-3xl md:text-5xl text-white">
              Latest EtherCAT <span className="text-signal-red">Innovations</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {whatsNew.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: i * 0.12, ease: EASE }}
                whileHover={{ y: -6 }}
                className="group relative p-7 bg-[#111111] border border-white/10 hover:border-signal-red/40 transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-[10px] tracking-[0.15em] text-signal-red">
                    {item.tag}
                  </span>
                  <span className="font-mono text-xs text-white/20">
                    {item.number}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-2xl text-white mb-4 group-hover:text-signal-red transition-colors">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.desc}
                </p>

                <div className="mt-8 flex items-center gap-2 text-xs font-mono text-gray-600 group-hover:text-signal-red transition-colors">
                  <Check className="w-4 h-4" />
                  ETHERCAT TECHNOLOGY
                </div>

                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-signal-red group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="relative py-20 bg-[#111111] border-t border-white/5 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '24px 24px'
          }}
        />

        <motion.div
          className="absolute left-1/2 top-0 -translate-x-1/2 w-[500px] h-[250px] bg-signal-red/10 blur-[100px] rounded-full"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 6, repeat: Infinity }}
        />

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto px-4 text-center"
        >
          <span className="font-mono text-xs text-signal-red tracking-[0.25em] uppercase">
            Connected by Innovation
          </span>

          <h2 className="font-heading font-bold text-3xl md:text-5xl text-white mt-5 mb-5">
            Powering the Future of
            <span className="block text-signal-red">Industrial Communication.</span>
          </h2>

          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed mb-9">
            Discover how EtherCAT technology can bring speed, precision, and reliability to your automation projects.
          </p>

          <BlobButton
            href="https://www.ethercat.org"
            variant="primary"
            className="inline-flex"
          >
            Explore EtherCAT
            <ArrowUpRight className="w-4 h-4" />
          </BlobButton>
        </motion.div>
      </section>

    </main>
  );
}
