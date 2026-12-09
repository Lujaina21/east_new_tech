
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Droplets,
  Factory,
  Wifi,
  Monitor,
  ArrowRight,
  CheckCircle,
  ArrowUpRight,
  Zap,
} from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1];

const solutions = [
  {
    icon: Droplets,
    number: '01',
    title: 'Water & Wastewater Treatment',
    desc: 'Complete automation solutions for drinking water and wastewater treatment plants. SCADA, PLC programming, and IoT monitoring.',
    highlights: [
      '55% of Cairo drinking water production',
      '100% IoT Smart Water Network',
      'Remote monitoring & diagnostics',
    ],
  },
  {
    icon: Factory,
    number: '02',
    title: 'Industrial Automation',
    desc: 'Turnkey automation systems for manufacturing, process control, and industrial facilities using Beckhoff technology.',
    highlights: [
      'Custom PLC programming',
      'Drive & motion control',
      'Safety system integration',
    ],
  },
  {
    icon: Monitor,
    number: '03',
    title: 'LV Control & Operating Panels',
    desc: 'Design, manufacture, and commissioning of low-voltage control panels and operator stations to the highest standards.',
    highlights: [
      'Engineered to IEC standards',
      'Custom HMI design',
      'Full documentation package',
    ],
  },
  {
    icon: Wifi,
    number: '04',
    title: 'IoT & Smart Networks',
    desc: 'Connected infrastructure solutions leveraging Beckhoff IoT capabilities, TwinCAT connectivity, and cloud integration.',
    highlights: [
      'Real-time data collection',
      'Cloud dashboard integration',
      'Predictive analytics',
    ],
  },
];

const process = [
  {
    step: '01',
    title: 'Consult',
    desc: 'Understanding requirements and defining the optimal Beckhoff-based solution.',
  },
  {
    step: '02',
    title: 'Design',
    desc: 'Detailed engineering, panel layouts, PLC architecture, and HMI design.',
  },
  {
    step: '03',
    title: 'Build',
    desc: 'Manufacturing control panels, programming TwinCAT software, and system testing.',
  },
  {
    step: '04',
    title: 'Deploy',
    desc: 'On-site commissioning, operator training, and ongoing technical support.',
  },
];

// Reuses the same blob button classes and animation from your other pages.
function BlobButton({ to, href, variant = 'primary', children, className = '' }) {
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

  return (
    <Link to={to} className={classes}>
      {content}
    </Link>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE },
  },
};

export default function Solutions() {
  return (
    <main className="overflow-hidden bg-industrial-grey">

      {/* Hero */}
      <section className="relative bg-[#151515] pt-24 pb-20 lg:pt-28 lg:pb-28">
        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Red ambient glow */}
        <div className="absolute -top-40 right-0 h-[450px] w-[450px] rounded-full bg-signal-red/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">

            {/* Hero Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.13 },
                },
              }}
            >
              <motion.div variants={fadeUp}>
                <span className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-signal-red">
                  <span className="h-px w-8 bg-signal-red" />
                  Technology / Our Solutions
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="mt-6 font-heading text-5xl font-bold leading-[1.08] tracking-tight text-white md:text-6xl xl:text-7xl"
              >
                System
                <br />
                <span className="text-signal-red">Integration.</span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-7 max-w-xl text-base leading-8 text-gray-400 md:text-lg"
              >
                At East New Technology, we don't just sell Beckhoff products — we engineer complete
                automation solutions. From concept to commissioning, our team delivers turnkey systems
                that leverage the full power of Beckhoff, TwinCAT, and EtherCAT.
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="mt-4 max-w-xl text-sm leading-7 text-gray-500 md:text-base"
              >
                Our expertise spans water treatment, industrial automation, IoT networks, and
                custom control panel manufacturing — trusted by Egypt's largest utilities and industrial operators.
              </motion.p>

              <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-5">
                <BlobButton to="/projects" variant="primary">
                  See Our Projects
                  <ArrowRight className="h-4 w-4" />
                </BlobButton>

                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gray-600">
                  Engineering / Automation / Integration
                </span>
              </motion.div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: 45, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 1, ease: EASE, delay: 0.25 }}
              className="relative"
            >
              <div className="absolute -inset-3 border border-signal-red/20" />

              <div className="relative overflow-hidden bg-[#202020]">
                <img
                  src="https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/822c3d03b_generated_d4f2061f.png"
                  alt="Custom control panel with organized wiring"
                  className="h-[320px] w-full object-cover transition-transform duration-1000 hover:scale-105 lg:h-[480px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-signal-red">
                      East New Technology
                    </span>
                    <p className="mt-1 text-lg font-semibold text-white">
                      Engineered to perform.
                    </p>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center border border-white/30 text-white">
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                </div>
              </div>

              {/* Floating label */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-5 top-10 hidden border border-white/10 bg-[#202020] px-5 py-4 shadow-xl sm:block"
              >
                <div className="flex items-center gap-3">
                  <Zap className="h-5 w-5 text-signal-red" />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-widest text-gray-500">
                      Our approach
                    </p>
                    <p className="text-sm font-semibold text-white">
                      Complete Integration
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="relative bg-industrial-grey py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-signal-red">
                What We Do
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold text-text-primary md:text-4xl">
                Our Core Solutions<span className="text-signal-red">.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-gray-500">
              Integrated engineering capabilities designed to connect technology,
              operations, and infrastructure.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {solutions.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: i * 0.12, ease: EASE }}
                whileHover={{ y: -7 }}
                className="group relative overflow-hidden border border-gray-200 bg-white p-7 transition-shadow duration-300 hover:border-signal-red/40 hover:shadow-xl md:p-9"
              >
                {/* Number */}
                <span className="absolute right-7 top-6 font-mono text-5xl font-bold text-gray-100 transition-colors duration-300 group-hover:text-signal-red/10">
                  {s.number}
                </span>

                {/* Icon */}
                <div className="relative mb-7 flex h-14 w-14 items-center justify-center bg-signal-red/10 transition-colors duration-300 group-hover:bg-signal-red">
                  <s.icon className="h-7 w-7 text-signal-red transition-colors duration-300 group-hover:text-white" />
                </div>

                <h3 className="relative mb-3 max-w-sm font-heading text-xl font-bold text-text-primary md:text-2xl">
                  {s.title}
                </h3>

                <p className="mb-7 max-w-lg text-sm leading-7 text-gray-500">
                  {s.desc}
                </p>

                <div className="mb-6 h-px w-full bg-gray-100" />

                <div className="space-y-3">
                  {s.highlights.map((h, index) => (
                    <motion.div
                      key={h}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + index * 0.08 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-signal-red" />
                      <span className="text-sm text-gray-600">{h}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Hover accent */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-signal-red transition-all duration-500 group-hover:w-full" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="relative overflow-hidden bg-[#151515] py-24 lg:py-28">
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-signal-red/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-16"
          >
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-signal-red">
              Our Process
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold text-white md:text-4xl">
              How We Deliver<span className="text-signal-red">.</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-gray-500">
              From the first conversation to on-site commissioning, every stage
              is focused on delivering a complete solution.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-6">
            {process.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: EASE }}
                className="group relative"
              >
                {/* Connector */}
                {i !== process.length - 1 && (
                  <div className="absolute left-16 top-7 hidden h-px w-[calc(100%-3rem)] bg-gray-700 md:block">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.3 + i * 0.15 }}
                      className="h-full origin-left bg-signal-red"
                    />
                  </div>
                )}

                <div className="relative mb-7 flex h-14 w-14 items-center justify-center border border-gray-700 bg-[#202020] transition-all duration-300 group-hover:border-signal-red group-hover:bg-signal-red">
                  <span className="font-mono text-sm font-bold text-signal-red transition-colors group-hover:text-white">
                    {p.step}
                  </span>
                </div>

                <h3 className="mb-3 font-heading text-xl font-bold text-white">
                  {p.title}
                </h3>
                <p className="max-w-xs text-sm leading-7 text-gray-500">
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mt-20 flex flex-col items-start justify-between gap-7 border-t border-gray-800 pt-10 md:flex-row md:items-center"
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-signal-red">
                Have a project in mind?
              </span>
              <h3 className="mt-2 font-heading text-2xl font-bold text-white md:text-3xl">
                Let's engineer something better.
              </h3>
            </div>

            <BlobButton to="/contact" variant="primary">
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </BlobButton>
          </motion.div>
        </div>
      </section>

      {/* Goo filter for blob buttons */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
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
    </main>
  );
}
