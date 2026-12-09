import React, { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import {
  Shield,
  Target,
  Award,
  Users,
  ArrowRight,
  Factory,
  Cpu,
  Network,
  Zap,
  ChevronDown,
} from "lucide-react";

// ==========================================
// BLOB BUTTON COMPONENT
// ==========================================

function BlobButton({ to, href, variant = "primary", children, className = "" }) {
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

  const buttonClass = `blob-btn blob-btn--${variant} ${className}`;

  if (to) {
    return (
      <Link to={to} className={buttonClass}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} className={buttonClass}>
      {content}
    </a>
  );
}

// ==========================================
// BLOB GOO FILTER
// ==========================================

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
  );
}

// ==========================================
// DATA
// ==========================================

const milestones = [
  {
    year: "2014",
    title: "Company Founded",
    desc: "East New Technology established as the sole Beckhoff representative in Egypt.",
  },
  {
    year: "2016",
    title: "First Major Water Project",
    desc: "Secured our first drinking water treatment plant automation contract with Cairo Water Company.",
  },
  {
    year: "2018",
    title: "25% Market Share",
    desc: "Achieved 25% of Cairo drinking water production through multiple plant automation projects.",
  },
  {
    year: "2020",
    title: "IoT Smart Network Launch",
    desc: "Initiated the IoT Smart Water Network project for Cairo Water Company.",
  },
  {
    year: "2022",
    title: "55% Market Impact",
    desc: "Reached 55% share of all drinking water produced by Cairo Water Company.",
  },
  {
    year: "2024",
    title: "100% IoT Coverage",
    desc: "Achieved complete coverage of Cairo Water's IoT Smart Water Network.",
  },
  {
    year: "2026",
    title: "Continued Growth",
    desc: "Expanding into new sectors and driving Egypt's Industry 4.0 transformation.",
  },
];

const values = [
  {
    icon: Shield,
    number: "01",
    title: "Sole Representative",
    desc: "Exclusive Beckhoff partner in Egypt, with direct factory support and full product access.",
  },
  {
    icon: Target,
    number: "02",
    title: "Mission Critical",
    desc: "Delivering automation solutions for essential infrastructure where reliability matters most.",
  },
  {
    icon: Award,
    number: "03",
    title: "German Engineering",
    desc: "Powered by Beckhoff's innovation in PC-based automation and industrial control.",
  },
  {
    icon: Users,
    number: "04",
    title: "Local Expertise",
    desc: "Egyptian engineers with deep knowledge of local requirements, codes, and infrastructure.",
  },
];

const stats = [
  { value: 2014, suffix: "", label: "Established", prefix: "" },
  { value: 55, suffix: "%", label: "Water Production Impact", prefix: "" },
  { value: 100, suffix: "%", label: "IoT Network Coverage", prefix: "" },
  { value: 40, suffix: "+", label: "Years of Beckhoff Innovation", prefix: "" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

// ==========================================
// COUNTER
// ==========================================

function Counter({ value, suffix, prefix }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const count = useMotionValue(0);
  const spring = useSpring(count, { duration: 2200 });

  const rounded = useTransform(spring, (latest) =>
    Math.round(latest).toLocaleString()
  );

  const [display, setDisplay] = React.useState("0");

  useEffect(() => {
    if (isInView) {
      count.set(value);
    }
  }, [isInView, count, value]);

  useEffect(() => {
    return rounded.on("change", setDisplay);
  }, [rounded]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

// ==========================================
// ABOUT PAGE
// ==========================================

export default function About() {
  return (
    <main className="bg-[#101010] overflow-hidden">

      {/* SVG FILTER */}
      <BlobFilter />

      {/* HERO */}
      <section className="relative min-h-[650px] flex items-center bg-[#111]">
        <div className="absolute inset-0">
          <img
            src="https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/4eefd504f_generated_48e2f06f.png"
            alt="East New Technology engineering"
            className="w-full h-full object-cover opacity-25"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#101010] via-[#101010]/90 to-[#101010]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-transparent to-transparent" />
        </div>

        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/10 blur-[150px] rounded-full" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-28 w-full">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
            className="max-w-3xl"
          >
            <motion.div
              variants={fadeUp}
              className="flex items-center gap-3 mb-6"
            >
              <span className="w-10 h-[2px] bg-red-600" />

              <span className="text-red-500 font-mono text-xs tracking-[0.3em] uppercase">
                About East New Technology
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-white text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight"
            >
              Engineering
              <br />
              <span className="text-red-600">Tomorrow.</span>
              <br />
              Today.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-gray-300 text-base md:text-lg leading-8 mt-8 max-w-2xl"
            >
              We transform industrial challenges into intelligent automation
              solutions. As the sole authorized Beckhoff representative in
              Egypt, we connect German engineering with local expertise.
            </motion.p>

            {/* HERO BUTTONS */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap gap-5 mt-10"
            >
              <BlobButton to="/contact" variant="primary">
                Let's Work Together <ArrowRight className="ml-2 w-4 h-4" />
              </BlobButton>

              <BlobButton href="#journey" variant="secondary">
                Explore Our Journey <ChevronDown className="ml-2 w-4 h-4" />
              </BlobButton>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="hidden lg:block absolute bottom-20 right-10 border-l-2 border-red-600 pl-5"
          >
            <p className="text-white text-sm font-semibold">EST. 2014</p>

            <p className="text-gray-500 text-xs tracking-widest mt-1">
              ENGINEERING EXCELLENCE
            </p>
          </motion.div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#171717] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-red-500 text-xs font-mono tracking-[0.3em] uppercase">
              Who We Are
            </span>

            <h2 className="text-white text-4xl md:text-5xl font-bold mt-5 leading-tight">
              Technology that
              <span className="text-red-600"> moves industries.</span>
            </h2>

            <p className="text-gray-400 leading-8 mt-7">
              Founded in 2014, East New Technology is the sole authorized
              representative for Beckhoff Automation GmbH in Egypt. We provide
              sales, technical support, and custom automation solutions for
              clients across multiple industries.
            </p>

            <p className="text-gray-400 leading-8 mt-5">
              Beyond representation, we are a trusted system integrator,
              designing and building LV control panels, SCADA systems, and IoT
              solutions using Beckhoff products, TwinCAT software, and EtherCAT
              technology.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-10">
              {[
                { icon: Cpu, label: "PC-Based Automation" },
                { icon: Network, label: "Industrial IoT" },
                { icon: Factory, label: "System Integration" },
                { icon: Zap, label: "Smart Infrastructure" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 text-gray-300"
                >
                  <item.icon className="text-red-500 w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-red-600" />

            <img
              src="https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/4eefd504f_generated_48e2f06f.png"
              alt="Industrial automation engineering"
              className="w-full h-[420px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />

            <div className="absolute -bottom-5 -right-5 bg-red-600 text-white p-6">
              <p className="text-4xl font-bold">12+</p>
              <p className="text-xs uppercase tracking-widest mt-1">
                Years of Excellence
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-red-600 py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="text-white border-l border-white/30 pl-5"
            >
              <p className="text-4xl md:text-5xl font-bold tracking-tight">
                <Counter {...stat} />
              </p>

              <p className="text-white/75 text-xs md:text-sm mt-3 uppercase tracking-wider">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-[#101010] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="max-w-2xl mb-14"
          >
            <span className="text-red-500 text-xs font-mono tracking-[0.3em] uppercase">
              What Defines Us
            </span>

            <h2 className="text-white text-4xl md:text-5xl font-bold mt-4">
              Built on <span className="text-red-600">Trust.</span>
              <br />
              Driven by <span className="text-red-600">Innovation.</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                whileHover={{ y: -8 }}
                className="group relative bg-[#1b1b1b] border border-white/5 p-8 hover:border-red-600/60 transition-colors duration-300 overflow-hidden"
              >
                <span className="absolute top-5 right-6 text-gray-700 font-mono text-3xl group-hover:text-red-600/40 transition-colors">
                  {v.number}
                </span>

                <v.icon className="w-9 h-9 text-red-600 mb-8 group-hover:scale-110 transition-transform duration-300" />

                <h3 className="text-white text-lg font-semibold mb-3">
                  {v.title}
                </h3>

                <p className="text-gray-500 text-sm leading-7">{v.desc}</p>

                <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-red-600 group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section id="journey" className="bg-[#171717] py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-red-500 text-xs font-mono tracking-[0.3em] uppercase">
              Our Journey
            </span>

            <h2 className="text-white text-4xl md:text-5xl font-bold mt-4">
              Milestones That <span className="text-red-600">Matter.</span>
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2" />

            <div className="space-y-12">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -45 : 45 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7 }}
                  className={`relative flex flex-col md:flex-row ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div
                    className={`md:w-1/2 pl-12 ${
                      i % 2 === 0
                        ? "md:pr-16 md:pl-0 md:text-right"
                        : "md:pl-16"
                    }`}
                  >
                    <span className="text-red-500 font-mono text-xl font-bold">
                      {m.year}
                    </span>

                    <h3 className="text-white text-xl font-semibold mt-2">
                      {m.title}
                    </h3>

                    <p className="text-gray-500 leading-7 mt-3 text-sm">
                      {m.desc}
                    </p>
                  </div>

                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-1 w-3 h-3 rounded-full bg-red-600 ring-4 ring-red-600/20" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-[#101010] py-24 overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-red-600/10 blur-[120px] rounded-full" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative max-w-5xl mx-auto px-6 text-center"
        >
          <span className="text-red-500 text-xs font-mono tracking-[0.3em] uppercase">
            Let's Build the Future
          </span>

          <h2 className="text-white text-4xl md:text-6xl font-bold mt-5">
            Have a project in mind?
          </h2>

          <p className="text-gray-400 mt-6 max-w-xl mx-auto leading-7">
            Let's discuss how our automation expertise can help transform your
            operations.
          </p>

          {/* CTA BUTTON */}
          <div className="mt-9 flex justify-center">
            <BlobButton to="/contact" variant="primary">
              Contact Our Team <ArrowRight className="ml-2 w-4 h-4" />
            </BlobButton>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
