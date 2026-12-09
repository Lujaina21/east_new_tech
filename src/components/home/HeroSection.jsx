import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useInView } from "framer-motion";
import { ArrowRight, Shield, Activity, Cpu, Radio } from "lucide-react";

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

const STATS = [
  {
    num: 55,
    suffix: "%",
    label: "Cairo Drinking Water Production",
    sub: "Market Share",
    icon: Activity,
  },
  {
    num: 2.5,
    suffix: "M",
    label: "Cubic Meters / Day",
    sub: "Capacity Managed",
    icon: Cpu,
  },
  {
    num: 100,
    suffix: "%",
    label: "IoT Smart Water Network",
    sub: "Cairo Water Company",
    icon: Radio,
  },
  {
    num: 12,
    suffix: "+",
    label: "Years of Excellence",
    sub: "Since 2014",
    icon: Shield,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

function AnimatedNumber({ value, suffix, active }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;

    let start = null;
    let frameId;
    const duration = 1600;

    const animate = (timestamp) => {
      if (!start) start = timestamp;

      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);

      setDisplay(value * eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [active, value]);

  const formatted = Number.isInteger(value)
    ? Math.round(display)
    : display.toFixed(1);

  return (
    <>
      {formatted}
      <span className="text-signal-red">{suffix}</span>
    </>
  );
}

export default function HeroSection() {
  const reduceMotion = useReducedMotion();
  const statsRef = useRef(null);

  const statsInView = useInView(statsRef, {
    once: true,
    amount: 0.3,
  });

  const motionSettings = reduceMotion
    ? {}
    : {
        initial: "hidden",
        animate: "visible",
        variants: containerVariants,
      };

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-[#242424]">
      {/* Background video */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover motion-reduce:hidden"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source
            src="https://assets.mixkit.co/videos/47257/47257-720.mp4"
            type="video/mp4"
          />
          <source
            src="https://assets.mixkit.co/videos/47257/47257-360.mp4"
            type="video/mp4"
          />
        </video>

        {/* Video overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#242424]/95 via-[#242424]/65 to-[#242424]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#242424]/95 via-transparent to-[#242424]/40" />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Technical grid */}
      <div className="absolute inset-0 hero-grid opacity-20 pointer-events-none" />

      {/* Animated background glow */}
      {!reduceMotion && (
        <>
          <motion.div
            animate={{
              x: [0, 40, 0],
              y: [0, -30, 0],
              opacity: [0.15, 0.3, 0.15],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-40 right-[10%] w-[450px] h-[450px] rounded-full bg-signal-red/20 blur-[130px] pointer-events-none"
          />

          <motion.div
            animate={{
              x: [0, -30, 0],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-0 left-[25%] w-[350px] h-[350px] rounded-full bg-red-900/30 blur-[120px] pointer-events-none"
          />
        </>
      )}

      {/* Gooey filter */}
      <svg
        aria-hidden="true"
        focusable="false"
        style={{ position: "absolute", width: 0, height: 0 }}
      >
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

      {/* Small technical label */}
      <div className="absolute top-8 right-8 hidden lg:flex items-center gap-3 text-white/40 font-mono text-[9px] tracking-[0.2em]">
        <span className="w-2 h-2 rounded-full bg-signal-red animate-pulse" />
        AUTOMATION SYSTEMS / EGYPT
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 lg:px-8 py-24">
        {/* Hero content */}
        <motion.div {...motionSettings} className="max-w-3xl">
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-3 mb-7"
          >
            <div className="w-9 h-9 flex items-center justify-center border border-signal-red/40 bg-signal-red/10 rounded-lg">
              <Shield className="w-4 h-4 text-signal-red" />
            </div>

            <span className="font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase text-gray-300">
              BECKHOFF SYSTEM INTEGRATOR IN EGYPT
            </span>

            <span className="hidden sm:block w-12 h-px bg-signal-red/60" />
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="relative text-5xl md:text-7xl lg:text-[88px] font-heading font-bold text-white leading-[0.95] tracking-tight mb-7"
          >
            Precision
            <br />
            <span className="relative inline-block text-signal-red">
              Automation
            </span>
            <br />
            <span className="text-white">at Scale.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base md:text-xl text-gray-300 leading-relaxed max-w-xl mb-9"
          >
            Delivering world-class Beckhoff automation solutions and custom
            control systems for Egypt's critical infrastructure since 2014.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-5"
          >
            <BlobButton to="/technology" variant="primary">
              Explore Technology <ArrowRight className="w-4 h-4" />
            </BlobButton>

            <BlobButton to="/projects" variant="secondary">
              View Projects
            </BlobButton>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            variants={itemVariants}
            className="hidden md:flex items-center gap-3 mt-12 text-gray-500"
          >
            <span className="w-8 h-px bg-signal-red" />

            <span className="font-mono text-[9px] tracking-[0.2em] uppercase">
              ENGINEERING THE FUTURE
            </span>
          </motion.div>
        </motion.div>

        {/* Statistics */}
        <div ref={statsRef} className="relative mt-20">
          {/* Outer frame */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{
              opacity: statsInView ? 1 : 0,
              scale: statsInView ? 1 : 0.97,
            }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 rounded-xl border border-white/10 shadow-2xl pointer-events-none"
          />

          <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-px rounded-xl overflow-hidden bg-white/10">
            {STATS.map((stat, i) => {
              const Icon = stat.icon;

              return (
                <motion.div
                  key={stat.sub}
                  initial={
                    reduceMotion ? false : { opacity: 0, y: 35, scale: 0.9 }
                  }
                  animate={
                    reduceMotion || statsInView
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: 35, scale: 0.9 }
                  }
                  transition={{
                    duration: 0.75,
                    delay: reduceMotion ? 0 : i * 0.13,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative overflow-hidden bg-[#292929]/90 backdrop-blur-xl p-5 lg:p-7 min-h-[160px] transition-colors duration-300 hover:bg-[#333333]"
                >
                  {/* Fixed top accent line */}
                  <span className="absolute top-0 left-0 right-0 h-[2px] bg-signal-red origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out z-20 pointer-events-none" />

                  {/* Icon and label */}
                  <div className="flex items-center justify-between gap-2">
                    <dt className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.16em] text-gray-400">
                      {stat.sub}
                    </dt>

                    <Icon
                      size={17}
                      className="text-gray-500 group-hover:text-signal-red transition-colors duration-300"
                    />
                  </div>

                  {/* Number */}
                  <dd className="mt-5 font-heading font-bold text-3xl md:text-4xl text-white leading-none tabular-nums">
                    <AnimatedNumber
                      value={stat.num}
                      suffix={stat.suffix}
                      active={statsInView}
                    />
                  </dd>

                  {/* Description */}
                  <dd className="mt-3 text-xs md:text-sm text-gray-300 leading-snug">
                    {stat.label}
                  </dd>

                  {/* Background number */}
                  <span className="absolute -right-1 -bottom-5 text-7xl font-bold text-white/[0.025] pointer-events-none select-none">
                    0{i + 1}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom animated data trace */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden">
        <motion.div
          animate={reduceMotion ? {} : { x: ["-100%", "100%"] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "linear",
          }}
          className="w-1/2 h-full bg-gradient-to-r from-transparent via-signal-red to-transparent"
        />
      </div>

      <style>{`
        .hero-grid {
          background-image:
            linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px);
          background-size: 65px 65px;
          mask-image: linear-gradient(to bottom, black, transparent 90%);
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-grid {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
