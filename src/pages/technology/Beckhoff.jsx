import React from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Monitor,
  Cpu,
  Gauge,
  ArrowRight,
  Check,
  ArrowUpRight,
  Factory,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";

const EASE = [0.16, 1, 0.3, 1];

const products = [
  {
    icon: Monitor,
    number: "01",
    title: "Industrial PCs",
    tag: "PC-BASED CONTROL",
    desc: "Scalable, PC-based control technology for all performance classes. From compact embedded PCs to high-end server systems.",
  },
  {
    icon: Cpu,
    number: "02",
    title: "I/O Systems",
    tag: "MODULAR CONNECTIVITY",
    desc: "Modular I/O system with over 500 different signal types. EtherCAT-based for maximum speed and minimum wiring effort.",
  },
  {
    icon: Gauge,
    number: "03",
    title: "Drive Technology",
    tag: "MOTION CONTROL",
    desc: "Complete drive solutions from servo drives to linear motors. Seamlessly integrated into TwinCAT automation software.",
  },
];

const advantages = [
  "PC-based control eliminates the need for proprietary PLC hardware",
  "One integrated software platform (TwinCAT) for all automation tasks",
  "Scalable solutions from small machine to large plant",
  "Open standards: EtherCAT, OPC UA, MQTT for seamless connectivity",
  "Continuous innovation with 40+ years of automation expertise",
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

/* BLOB BUTTON */
function BlobButton({
  to,
  href,
  variant = "primary",
  children,
  className = "",
}) {
  const content = (
    <>
      <span className="blob-btn__label relative z-10 flex items-center justify-center">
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

export default function Beckhoff() {
  return (
    <main className="overflow-hidden bg-industrial-grey">
      {/* SVG BLOB FILTER */}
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
          className="absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />

        <motion.div
          className="absolute -top-40 right-[-10%] w-[550px] h-[550px] rounded-full bg-red-600/15 blur-[120px]"
          animate={{
            x: [0, -50, 0],
            y: [0, 40, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 pt-16 pb-20 md:pt-24 md:pb-28">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15 },
              },
            }}
            className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center"
          >
            {/* HERO COPY */}
            <div>
              <motion.div
                variants={reveal}
                className="flex items-center gap-3 mb-7"
              >
                <span className="w-9 h-[2px] bg-signal-red" />

                <span className="font-mono text-xs text-signal-red uppercase tracking-[0.22em]">
                  Technology / Beckhoff
                </span>
              </motion.div>

              <motion.h1
                variants={reveal}
                className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-white"
              >
                Beckhoff
                <br />
                <span className="text-signal-red">Automation.</span>
              </motion.h1>

              <motion.p
                variants={reveal}
                className="text-gray-300 text-base md:text-lg leading-relaxed mt-7 max-w-xl"
              >
                Beckhoff Automation implements open automation systems based on
                PC Control technology. The product range covers Industrial PCs,
                I/O and fieldbus components, drive technology, and automation
                software. Products that can be used as separate components or
                integrated into a complete, seamless control system are
                available for all industries.
              </motion.p>

              <motion.p
                variants={reveal}
                className="text-gray-400 text-sm leading-relaxed mt-5 max-w-xl"
              >
                Founded in 1980, Beckhoff has been a pioneer of PC-based
                control. Today the company employs over 5,500 people worldwide
                and is represented in more than 75 countries.
              </motion.p>

              {/* HERO BUTTONS */}
              <motion.div
                variants={reveal}
                className="flex flex-wrap gap-4 mt-9"
              >
                <BlobButton href="https://www.beckhoff.com" variant="primary">
                  Visit Beckhoff.com
                  <ExternalLink className="w-4 h-4 ml-2" />
                </BlobButton>

                <BlobButton to="/contact" variant="secondary">
                  Request Quote
                </BlobButton>
              </motion.div>
            </div>

            {/* HERO IMAGE */}
            <motion.div
              initial={{ opacity: 0, x: 60, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: EASE }}
              className="relative"
            >
              <div className="relative overflow-hidden border border-white/10 bg-[#222]">
                <motion.img
                  src="https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/11eeb5851_embedded-pc_anschluss.png"
                  alt="Beckhoff automation PLC modules"
                  className="w-full h-[330px] md:h-[450px] object-cover"
                  whileHover={{ scale: 1.045 }}
                  transition={{ duration: 0.8, ease: EASE }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-6 left-6">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-white/60">
                    BECKHOFF AUTOMATION
                  </span>

                  <p className="text-white font-semibold mt-1">
                    Engineered for Performance
                  </p>
                </div>

                <div className="absolute top-5 right-5 border border-white/30 px-3 py-2 backdrop-blur-sm">
                  <span className="font-mono text-[10px] text-white tracking-widest">
                    PC CONTROL TECHNOLOGY
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-3 -left-3 w-20 h-20 border-l-2 border-b-2 border-signal-red pointer-events-none" />

              <div className="absolute -top-3 -right-3 w-20 h-20 border-t-2 border-r-2 border-signal-red pointer-events-none" />
            </motion.div>
          </motion.div>

          {/* STATISTICS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="grid grid-cols-2 md:grid-cols-4 border-t border-white/15 mt-20 pt-8 gap-8"
          >
            {[
              { value: "1980", label: "Year Founded" },
              { value: "5,500+", label: "Employees Worldwide" },
              { value: "75+", label: "Countries Represented" },
              { value: "40+", label: "Years of Innovation" },
            ].map((item) => (
              <div key={item.label}>
                <p className="font-heading text-2xl md:text-3xl font-bold text-white">
                  {item.value}
                </p>

                <p className="font-mono text-[10px] md:text-xs text-gray-500 uppercase tracking-wider mt-2">
                  {item.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-signal-red to-transparent" />
      </section>

      {/* PRODUCT PORTFOLIO */}
      <section className="py-20 md:py-28 bg-industrial-grey">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
            className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12"
          >
            <div>
              <span className="font-mono text-xs text-signal-red uppercase tracking-[0.2em]">
                Product Portfolio
              </span>

              <h2 className="font-heading font-bold text-3xl md:text-5xl text-text-primary mt-3">
                Core Product Lines
                <span className="text-signal-red">.</span>
              </h2>
            </div>

            <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
              A complete range of hardware and control solutions designed for
              modern industrial automation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            {products.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.15, duration: 0.7, ease: EASE }}
                whileHover={{ y: -8 }}
                className="relative group bg-white border border-gray-200 hover:border-signal-red/40 transition-colors duration-500 overflow-hidden"
              >
                <div className="p-8">
                  <div className="flex items-center justify-between mb-10">
                    <div className="w-14 h-14 bg-red-50 flex items-center justify-center group-hover:bg-signal-red rounded-full transition-colors duration-300">
                      <p.icon
                        size={27}
                        className="text-signal-red group-hover:text-white transition-colors duration-300"
                      />
                    </div>

                    <span className="font-mono text-xs text-gray-300">
                      {p.number}
                    </span>
                  </div>

                  <span className="font-mono text-[10px] text-signal-red tracking-[0.18em]">
                    {p.tag}
                  </span>

                  <h3 className="font-heading font-bold text-xl md:text-2xl text-text-primary mt-3 mb-4">
                    {p.title}
                  </h3>

                  <p className="text-gray-500 text-sm leading-relaxed min-h-[90px]">
                    {p.desc}
                  </p>
                </div>

                <motion.div
                  className="absolute bottom-0 left-0 h-[3px] bg-signal-red"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.15 + 0.3 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BECKHOFF ADVANTAGE */}
      <section className="bg-white py-20 md:py-28 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_0.9fr] gap-14 lg:gap-20 items-center">
            {/* ADVANTAGES */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.12 },
                },
              }}
            >
              <motion.div variants={reveal}>
                <span className="font-mono text-xs text-signal-red uppercase tracking-[0.2em]">
                  Why Beckhoff
                </span>

                <h2 className="font-heading font-bold text-3xl md:text-5xl text-text-primary mt-3 mb-5">
                  The Beckhoff
                  <br />
                  <span className="text-signal-red">Advantage.</span>
                </h2>

                <p className="text-gray-500 text-sm leading-relaxed max-w-lg mb-10">
                  A powerful combination of open architecture, integrated
                  engineering, and scalable automation.
                </p>
              </motion.div>

              <div className="space-y-0">
                {advantages.map((item, i) => (
                  <motion.div
                    key={i}
                    variants={reveal}
                    className="flex items-start gap-5 py-5 border-b border-gray-100 group"
                  >
                    <span className="font-mono text-xs text-gray-300 mt-1">
                      0{i + 1}
                    </span>

                    <div className="w-6 h-6 shrink-0 bg-red-50 flex items-center justify-center rounded-full">
                      <Check size={14} className="text-signal-red" />
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* PARTNERSHIP PANEL */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE }}
              className="relative bg-[#171717] p-8 md:p-12 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-red-600/15 blur-[90px]" />

              <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                  backgroundImage:
                    "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                  backgroundSize: "35px 35px",
                }}
              />

              <div className="relative">
                <div className="flex items-center gap-3 mb-12">
                  <div className="w-10 h-10 bg-signal-red flex items-center justify-center">
                    <Factory size={21} className="text-white" />
                  </div>

                  <span className="font-mono text-xs text-gray-400 tracking-[0.15em]">
                    EAST NEW TECHNOLOGY
                  </span>
                </div>

                <span className="font-mono text-xs text-signal-red uppercase tracking-[0.2em]">
                  Local Expertise / Global Technology
                </span>

                <h3 className="font-heading font-bold text-3xl md:text-4xl text-white mt-4 mb-6 leading-tight">
                  Beckhoff System
                  <br />
                  Integrator in
                  <br />
                  <span className="text-signal-red">Egypt.</span>
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed mb-9">
                  As a Beckhoff partner in Egypt, we provide direct access to
                  the full product portfolio, local technical support, and
                  custom engineering services.
                </p>

                {/* CONTACT BUTTON */}
                <BlobButton to="/contact" variant="primary">
                  Contact Us
                  <ArrowRight className="w-4 h-4 ml-2" />
                </BlobButton>

                <div className="mt-12 pt-6 border-t border-white/15 flex items-center justify-between">
                  <span className="font-mono text-[10px] text-gray-500 tracking-widest">
                    YOUR AUTOMATION PARTNER
                  </span>

                  <Zap size={18} className="text-signal-red" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-[#151515] py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="flex flex-col md:flex-row items-center justify-between gap-7"
          >
            <div>
              <span className="font-mono text-xs text-signal-red tracking-widest uppercase">
                Ready to get started?
              </span>

              <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mt-3">
                Let's build your next automation solution.
              </h2>
            </div>

            {/* DISCUSS PROJECT BUTTON */}
            <BlobButton to="/contact" variant="primary">
              Discuss Your Project
              <ArrowRight className="w-4 h-4 ml-2" />
            </BlobButton>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
