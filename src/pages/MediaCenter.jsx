
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Calendar,
  Clock,
  ArrowRight,
  Megaphone,
  BookOpen,
  Radio,
  ArrowUpRight,
  Bell,
  Newspaper,
  Zap,
} from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1];

const whatsNew = [
  {
    date: '2026.05.01',
    title: 'Beckhoff MX-System: New Modules Available',
    desc: 'The next-generation MX-System pluggable system eliminates the traditional control cabinet.',
    link: '/technology/beckhoff',
  },
  {
    date: '2026.04.18',
    title: 'TwinCAT Chat — AI Meets Automation',
    desc: 'Beckhoff integrates AI-powered code assistance directly into the TwinCAT engineering environment.',
    link: '/technology/twincat',
  },
  {
    date: '2026.04.05',
    title: 'EtherCAT G Reaches Milestone',
    desc: 'Gigabit EtherCAT adoption surpasses 1,000 implementations worldwide.',
    link: '/technology/ethercat',
  },
];

const webinars = [
  {
    date: 'June 12, 2026',
    time: '10:00 AM (Cairo)',
    title: 'TwinCAT 3: From Basics to IoT Integration',
    desc: 'A comprehensive workshop covering TwinCAT 3 programming, OPC UA, and MQTT connectivity.',
    type: 'Workshop',
  },
  {
    date: 'July 8, 2026',
    time: '2:00 PM (Cairo)',
    title: 'EtherCAT Network Design Best Practices',
    desc: 'Learn optimal network topologies, diagnostics, and troubleshooting for EtherCAT-based systems.',
    type: 'Webinar',
  },
  {
    date: 'August 20, 2026',
    time: '10:00 AM (Cairo)',
    title: 'Water Treatment Automation with Beckhoff',
    desc: 'Case study: How East New Technology automates drinking water plants for Cairo Water Company.',
    type: 'Training',
  },
];

const announcements = [
  {
    title: 'Office Relocation',
    desc: "East New Technology is moving to a larger facility in New Capital to accommodate our growing team and expanded workshops. The new office opens January 2027.",
    urgent: false,
  },
  {
    title: 'Beckhoff Trade Show — Cairo 2026',
    desc: 'Visit us at the Industrial Automation Expo in Cairo International Convention Center, October 15–17, 2026. Booth A12.',
    urgent: true,
  },
];

function BlobButton({
  to,
  href,
  variant = 'primary',
  children,
  className = '',
}) {
  const content = (
    <>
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
    </>
  );

  const classes = `blob-btn blob-btn--${variant} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {content}
      </a>
    );
  }

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes}>
      {content}
    </button>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

export default function MediaCenter() {
  return (
    <main className="overflow-hidden bg-white">

      {/* Blob SVG filter */}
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
<section className="relative bg-[#151515] overflow-hidden">
  <div
    className="absolute inset-0 opacity-[0.07]"
    style={{
      backgroundImage:
        'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
      backgroundSize: '55px 55px',
    }}
  />

  {/* Soft red glow */}
  <motion.div
    className="absolute -top-40 right-[-5%] w-[500px] h-[500px] rounded-full bg-signal-red/15 blur-[110px]"
    animate={{
      scale: [1, 1.2, 1],
      opacity: [0.35, 0.6, 0.35],
    }}
    transition={{
      duration: 9,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  />

  <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-24 md:py-28">
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="max-w-3xl"
    >
      <motion.div
        variants={fadeUp}
        className="flex items-center gap-3 mb-6"
      >
        <span className="w-8 h-[2px] bg-signal-red" />
        <span className="font-mono text-xs text-signal-red tracking-[0.22em] uppercase">
          Media Protocol
        </span>
      </motion.div>

      <motion.h1
        variants={fadeUp}
        className="font-heading font-bold text-5xl md:text-7xl text-white leading-[1.05] mb-6"
      >
        Media
        <span className="text-signal-red"> Center.</span>
      </motion.h1>

      <motion.p
        variants={fadeUp}
        className="text-gray-400 text-base md:text-lg leading-relaxed max-w-2xl"
      >
        Stay connected with the latest in automation technology,
        upcoming training events, and company announcements.
      </motion.p>

      <motion.div
        variants={fadeUp}
        className="flex items-center gap-3 mt-9"
      >
        <span className="w-2 h-2 rounded-full bg-signal-red animate-pulse" />
        <span className="font-mono text-[10px] tracking-[0.18em] text-gray-400 uppercase">
          Latest Updates
        </span>
        <span className="w-10 h-px bg-gray-700" />
        <span className="font-mono text-[10px] tracking-[0.18em] text-gray-500 uppercase">
          East New Technology
        </span>
      </motion.div>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotate: -12 }}
      animate={{ opacity: 0.08, scale: 1, rotate: 0 }}
      transition={{ duration: 1.2, ease: EASE }}
      className="absolute right-8 lg:right-24 top-1/2 -translate-y-1/2 hidden md:block"
    >
      <Newspaper className="w-64 h-64 text-white" strokeWidth={0.6} />
    </motion.div>
  </div>

  <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-signal-red to-transparent" />
</section>


      {/* ANNOUNCEMENTS */}
      <section className="bg-[#F7F7F7] py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-7"
          >
            <div className="w-10 h-10 flex items-center justify-center bg-signal-red/10 rounded-sm">
              <Megaphone className="w-5 h-5 text-signal-red" />
            </div>
            <div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-signal-red uppercase">
                Company Broadcast
              </span>
              <h2 className="font-heading font-semibold text-xl text-[#171717]">
                Announcements
              </h2>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-5">
            {announcements.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: EASE }}
                whileHover={{ y: -4 }}
                className={`relative bg-white border rounded-sm p-6 md:p-7 shadow-sm hover:shadow-md transition-shadow ${
                  a.urgent
                    ? 'border-signal-red/30'
                    : 'border-gray-200'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-10 h-10 shrink-0 flex items-center justify-center rounded-sm ${
                      a.urgent
                        ? 'bg-signal-red/10 text-signal-red'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {a.urgent ? (
                      <Bell className="w-5 h-5" />
                    ) : (
                      <Megaphone className="w-5 h-5" />
                    )}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3
                        className={`font-heading font-semibold ${
                          a.urgent ? 'text-signal-red' : 'text-[#171717]'
                        }`}
                      >
                        {a.title}
                      </h3>
                      {a.urgent && (
                        <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-1 bg-signal-red/10 text-signal-red rounded-sm">
                          Important
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {a.desc}
                    </p>
                  </div>
                </div>

                <div
                  className={`absolute bottom-0 left-0 h-[2px] w-full ${
                    a.urgent ? 'bg-signal-red' : 'bg-gray-200'
                  }`}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT'S NEW */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-4 h-4 text-signal-red" />
              <span className="font-mono text-xs text-signal-red tracking-[0.2em] uppercase">
                What's New
              </span>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="font-heading font-bold text-3xl md:text-4xl text-[#171717]">
                  Technology <span className="text-signal-red">Updates.</span>
                </h2>
                <p className="text-gray-500 text-sm mt-3 max-w-xl">
                  Stay informed about the latest developments and innovations
                  in industrial automation.
                </p>
              </div>
              <span className="font-mono text-xs text-gray-400">
                03 / LATEST UPDATES
              </span>
            </div>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {whatsNew.map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -7 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="h-full"
              >
                <Link
                  to={item.link}
                  className="group relative flex flex-col h-full min-h-[310px] bg-[#F7F7F7] border border-gray-200 hover:border-signal-red/40 rounded-sm p-7 overflow-hidden hover:shadow-lg transition-all duration-300"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-signal-red/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative flex items-center justify-between mb-10">
                    <span className="font-mono text-xs text-gray-400">
                      {item.date}
                    </span>
                    <span className="font-mono text-xs text-signal-red/60">
                      0{i + 1}
                    </span>
                  </div>

                  <div className="relative flex-1">
                    <div className="w-8 h-[2px] bg-signal-red mb-5 group-hover:w-14 transition-all duration-300" />
                    <h3 className="font-heading font-semibold text-xl text-[#171717] leading-snug mb-4 group-hover:text-signal-red transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="relative flex items-center justify-between mt-8 pt-5 border-t border-gray-200">
                    <span className="font-mono text-xs tracking-wider text-signal-red uppercase">
                      Read More
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-signal-red group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WEBINARS & TRAINING */}
      <section className="bg-[#F5F5F5] py-20 md:py-24 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="w-4 h-4 text-signal-red" />
              <span className="font-mono text-xs text-signal-red tracking-[0.2em] uppercase">
                Webinar Terminal
              </span>
            </div>

            <h2 className="font-heading font-bold text-3xl md:text-4xl text-[#171717]">
              Upcoming Training
              <span className="text-signal-red"> & Webinars.</span>
            </h2>
            <p className="text-gray-500 text-sm mt-3 max-w-xl">
              Develop your skills through technical sessions focused on
              automation, connectivity, and industrial solutions.
            </p>
          </motion.div>

          <div className="space-y-4">
            {webinars.map((w, i) => (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
                whileHover={{ x: 4 }}
                className="group relative bg-white border border-gray-200 hover:border-signal-red/40 rounded-sm p-6 md:p-7 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-[3px] h-full bg-signal-red scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />

                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="font-mono text-[10px] tracking-wider uppercase text-signal-red bg-signal-red/10 border border-signal-red/15 px-3 py-1 rounded-sm">
                        {w.type}
                      </span>

                      <span className="flex items-center gap-2 text-xs text-gray-400 font-mono">
                        <Calendar className="w-3.5 h-3.5 text-signal-red" />
                        {w.date}
                      </span>

                      <span className="flex items-center gap-2 text-xs text-gray-400 font-mono">
                        <Clock className="w-3.5 h-3.5 text-signal-red" />
                        {w.time}
                      </span>
                    </div>

                    <h3 className="font-heading font-semibold text-lg md:text-xl text-[#171717] group-hover:text-signal-red transition-colors duration-300">
                      {w.title}
                    </h3>

                    <p className="text-sm text-gray-500 leading-relaxed mt-2 max-w-3xl">
                      {w.desc}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <BlobButton variant="primary">
                      <Radio className="w-3.5 h-3.5" />
                      INITIALIZE REGISTRATION
                      <ArrowRight className="w-3.5 h-3.5" />
                    </BlobButton>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="relative bg-[#171717] py-16 md:py-20 overflow-hidden">
        <motion.div
          className="absolute -right-20 -bottom-40 w-96 h-96 rounded-full bg-signal-red/15 blur-[100px]"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-8"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-4 h-4 text-signal-red" />
                <span className="font-mono text-xs tracking-[0.2em] text-signal-red uppercase">
                  Stay Connected
                </span>
              </div>

              <h2 className="font-heading font-bold text-2xl md:text-3xl text-white">
                Innovation never
                <span className="text-signal-red"> stops.</span>
              </h2>
            </div>

            <BlobButton to="/contact" variant="primary">
              Get In Touch
              <ArrowRight className="w-4 h-4" />
            </BlobButton>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
