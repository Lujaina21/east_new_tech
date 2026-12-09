
// import React, { useEffect, useState } from "react";
// import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
// import { MapPin, Calendar, ArrowUpRight, X, MoveUpRight } from "lucide-react";

// const EASE = [0.16, 1, 0.3, 1];

// const projects = [
//   {
//     id: 1,
//     name: "Cairo Water Company — Drinking Water Plants",
//     category: "Water Treatment",
//     location: "Cairo, Egypt",
//     year: "2014 – Present",
//     brief:
//       "Automation and control systems for multiple drinking water treatment plants under Cairo Water Company, achieving 55% market share of total production capacity (2.5 million m³/day).",
//     details:
//       "Full SCADA implementation, PLC programming using TwinCAT 3, EtherCAT-based I/O networking, custom LV control panels, and remote monitoring systems.",
//     images: [
//       "https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/4e9b68066_generated_f7e84957.png",
//       "https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/f311b7fe2_generated_4f29f98e.png",
//     ],
//     stats: [
//       { label: "Production Share", value: "55%" },
//       { label: "Capacity", value: "2.5M m³/day" },
//     ],
//   },
//   {
//     id: 2,
//     name: "IoT Smart Water Network — Cairo",
//     category: "IoT / Smart Networks",
//     location: "Cairo, Egypt",
//     year: "2020 – Present",
//     brief:
//       "Complete IoT smart water network for Cairo Water Company — real-time monitoring of pressure, flow, and quality across the entire distribution network.",
//     details:
//       "100% implementation of the smart network project. Beckhoff IoT controllers, TwinCAT MQTT/OPC UA connectivity, cloud dashboard, and predictive analytics for leak detection.",
//     images: [
//       "https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/7b7f215c0_generated_f2da8719.png",
//       "https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/4e9b68066_generated_f7e84957.png",
//     ],
//     stats: [
//       { label: "Network Coverage", value: "100%" },
//       { label: "Real-Time Sensors", value: "500+" },
//     ],
//   },
//   {
//     id: 3,
//     name: "Wastewater Treatment Facility",
//     category: "Wastewater",
//     location: "Greater Cairo, Egypt",
//     year: "2019 – 2022",
//     brief:
//       "Automation of wastewater treatment processes including biological treatment, sludge handling, and chemical dosing systems.",
//     details:
//       "Beckhoff CX series controllers, EtherCAT distributed I/O, redundant SCADA system, and energy-efficient drive control for pumps and blowers.",
//     images: [
//       "https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/f311b7fe2_generated_4f29f98e.png",
//       "https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/822c3d03b_generated_d4f2061f.png",
//     ],
//     stats: [
//       { label: "Treatment Capacity", value: "200K m³/day" },
//       { label: "Energy Savings", value: "18%" },
//     ],
//   },
//   {
//     id: 4,
//     name: "Industrial Manufacturing Line",
//     category: "Industry",
//     location: "10th of Ramadan City, Egypt",
//     year: "2021 – 2023",
//     brief:
//       "High-speed production line automation with precise motion control, quality inspection, and MES integration.",
//     details:
//       "Beckhoff servo drives, TwinCAT motion control, EtherCAT real-time networking, and custom operator panels.",
//     images: [
//       "https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/822c3d03b_generated_d4f2061f.png",
//       "https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/d53b34f07_generated_4919ccc9.png",
//     ],
//     stats: [
//       { label: "Cycle Time", value: "<2s" },
//       { label: "Uptime", value: "99.2%" },
//     ],
//   },
// ];

// const CATEGORIES = ["All", ...new Set(projects.map((p) => p.category))];

// const modalContent = {
//   hidden: {},
//   show: {
//     transition: {
//       delayChildren: 0.12,
//       staggerChildren: 0.08,
//     },
//   },
// };

// const modalItem = {
//   hidden: { opacity: 0, y: 18 },
//   show: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.5, ease: EASE },
//   },
// };

// function ProjectCard({ project, index, onOpen, reduce }) {
//   const flip = index % 2 === 1;

//   // Image and text enter from their respective sides.
//   const imageDirection = flip ? 55 : -55;
//   const textDirection = flip ? -55 : 55;

//   return (
//     <motion.article
//       layout={!reduce}
//       initial={reduce ? false : { opacity: 0, y: 35 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.15 }}
//       transition={{ duration: 0.8, ease: EASE }}
//       className="group relative overflow-hidden rounded-2xl border border-gray-200/70 bg-white shadow-[0_8px_35px_rgba(0,0,0,0.04)] transition-all duration-500 hover:border-gray-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.10)]"
//     >
//       <div className="grid grid-cols-1 lg:grid-cols-5">

//         {/* Image side */}
//         <motion.div
//           initial={reduce ? false : { opacity: 0, x: imageDirection }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true, amount: 0.2 }}
//           transition={{ duration: 1, delay: 0.1, ease: EASE }}
//           className={`relative h-64 overflow-hidden lg:col-span-2 lg:h-auto lg:min-h-[340px] ${
//             flip ? "lg:order-2" : "lg:order-1"
//           }`}
//         >
//           <img
//             src={project.images[0]}
//             alt={project.name}
//             loading="lazy"
//             className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
//           />

//           {/* Image overlay */}
//           <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/10 transition-opacity duration-500 group-hover:opacity-80" />

//           {/* Image category */}
//           <span className="absolute left-5 top-5 z-10 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md">
//             {project.category}
//           </span>

//           {/* Project number */}
//           <span className="absolute bottom-4 left-5 z-10 font-heading text-7xl font-extrabold leading-none text-white/30 transition-all duration-500 group-hover:text-white/60 group-hover:translate-x-2">
//             {String(project.id).padStart(2, "0")}
//           </span>

//           {/* Image corner detail */}
//           <span className="absolute bottom-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-500 group-hover:rotate-45 group-hover:bg-signal-red group-hover:border-signal-red">
//             <MoveUpRight size={17} />
//           </span>
//         </motion.div>

//         {/* Text side */}
//         <motion.div
//           initial={reduce ? false : { opacity: 0, x: textDirection }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true, amount: 0.2 }}
//           transition={{ duration: 1, delay: 0.18, ease: EASE }}
//           className={`relative flex flex-col justify-between p-6 md:p-9 lg:col-span-3 lg:p-10 ${
//             flip ? "lg:order-1" : "lg:order-2"
//           }`}
//         >
//           {/* Red accent on the OUTER edge of the text side */}
//           <span
//             className={`absolute bottom-0 top-0 w-[3px] origin-center scale-y-0 bg-signal-red transition-transform duration-700 ease-out group-hover:scale-y-100 ${
//               flip ? "left-0" : "right-0"
//             }`}
//           />

//           <div>
//             {/* Project index / label */}
//             <div className="mb-5 flex items-center gap-3">
//               <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-signal-red">
//                 Project {String(project.id).padStart(2, "0")}
//               </span>
//               <span className="h-px w-10 bg-gray-200 transition-all duration-500 group-hover:w-16 group-hover:bg-signal-red" />
//             </div>

//             {/* Title */}
//             <h2 className="mb-5 max-w-xl font-heading text-2xl font-bold leading-tight text-text-primary transition-colors duration-300 group-hover:text-signal-red md:text-3xl">
//               {project.name}
//             </h2>

//             {/* Location and date */}
//             <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-gray-500">
//               <span className="flex items-center gap-2 rounded-full bg-gray-100 px-3 py-2">
//                 <MapPin className="h-3.5 w-3.5 text-signal-red" />
//                 {project.location}
//               </span>

//               <span className="flex items-center gap-2 rounded-full bg-gray-100 px-3 py-2">
//                 <Calendar className="h-3.5 w-3.5 text-signal-red" />
//                 {project.year}
//               </span>
//             </div>

//             {/* Brief */}
//             <p className="mb-8 max-w-2xl text-sm leading-7 text-gray-500 md:text-base">
//               {project.brief}
//             </p>
//           </div>

//           {/* Stats and action */}
//           <div className="border-t border-gray-100 pt-6">
//             <div className="mb-7 grid grid-cols-2 gap-5">
//               {project.stats.map((stat, i) => (
//                 <motion.div
//                   key={stat.label}
//                   initial={reduce ? false : { opacity: 0, y: 15 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{
//                     duration: 0.6,
//                     delay: 0.3 + i * 0.12,
//                     ease: EASE,
//                   }}
//                 >
//                   <span className="block font-heading text-2xl font-bold text-signal-red md:text-3xl">
//                     {stat.value}
//                   </span>
//                   <span className="mt-1 block font-mono text-[9px] uppercase tracking-wider text-gray-400 md:text-[10px]">
//                     {stat.label}
//                   </span>
//                 </motion.div>
//               ))}
//             </div>

//             {/* View details */}
//             <button
//               type="button"
//               onClick={() => onOpen(project)}
//               className="group/link inline-flex items-center gap-3 text-sm font-semibold text-text-primary transition-colors duration-300 hover:text-signal-red"
//               aria-label={`View details for ${project.name}`}
//             >
//               Explore Project

//               <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 transition-all duration-300 group-hover/link:rotate-45 group-hover/link:border-signal-red group-hover/link:bg-signal-red group-hover/link:text-white">
//                 <ArrowUpRight className="h-4 w-4" />
//               </span>
//             </button>
//           </div>
//         </motion.div>
//       </div>
//     </motion.article>
//   );
// }

// export default function Projects() {
//   const reduce = useReducedMotion();
//   const [selectedProject, setSelectedProject] = useState(null);
//   const [activeCategory, setActiveCategory] = useState("All");

//   const visible =
//     activeCategory === "All"
//       ? projects
//       : projects.filter((p) => p.category === activeCategory);

//   // Close modal with Escape and lock background scrolling.
//   useEffect(() => {
//     if (!selectedProject) return;

//     const onKey = (e) => {
//       if (e.key === "Escape") setSelectedProject(null);
//     };

//     const previousOverflow = document.body.style.overflow;
//     document.body.style.overflow = "hidden";
//     window.addEventListener("keydown", onKey);

//     return () => {
//       window.removeEventListener("keydown", onKey);
//       document.body.style.overflow = previousOverflow;
//     };
//   }, [selectedProject]);

//   const heroWords = [
//     { text: "Our", className: "text-white" },
//     { text: "Projects", className: "text-signal-red" },
//   ];

//   return (
//     <div className="overflow-hidden">

//       {/* ================= HERO ================= */}
//       <section className="relative overflow-hidden bg-gray-600 pb-20 pt-16 md:pb-24 md:pt-20">

//         {/* Technical grid */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 opacity-40"
//           style={{
//             backgroundImage:
//               "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
//             backgroundSize: "56px 56px",
//             maskImage: "linear-gradient(to bottom, black, transparent 90%)",
//             WebkitMaskImage:
//               "linear-gradient(to bottom, black, transparent 90%)",
//           }}
//         />

//         {/* Background glow */}
//         {!reduce && (
//           <>
//             <motion.div
//               aria-hidden="true"
//               animate={{
//                 x: [0, 40, 0],
//                 y: [0, -20, 0],
//                 opacity: [0.15, 0.3, 0.15],
//               }}
//               transition={{
//                 duration: 12,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//               }}
//               className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-signal-red/25 blur-[120px]"
//             />

//             <motion.div
//               aria-hidden="true"
//               animate={{
//                 x: [0, -25, 0],
//                 opacity: [0.05, 0.15, 0.05],
//               }}
//               transition={{
//                 duration: 10,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//               }}
//               className="pointer-events-none absolute -bottom-32 left-[20%] h-[350px] w-[350px] rounded-full bg-red-900/20 blur-[110px]"
//             />
//           </>
//         )}

//         <div className="relative mx-auto max-w-7xl px-4 lg:px-8">

//           {/* Eyebrow */}
//           <div className="mb-5 flex items-center gap-3">
//             <motion.span
//               initial={reduce ? false : { scaleX: 0 }}
//               animate={{ scaleX: 1 }}
//               transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
//               style={{ transformOrigin: "left" }}
//               className="block h-[2px] w-10 bg-signal-red"
//             />

//             <motion.span
//               initial={reduce ? false : { opacity: 0, x: -12 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
//               className="font-mono text-xs uppercase tracking-[0.2em] text-signal-red"
//             >
//               Infrastructure Ledger
//             </motion.span>
//           </div>

//           {/* Heading */}
//           <h1 className="mb-5 font-heading text-5xl font-bold leading-tight md:text-7xl">
//             {heroWords.map((word, i) => (
//               <span
//                 key={word.text}
//                 className="mr-3 inline-block overflow-hidden pb-2 align-bottom"
//               >
//                 <motion.span
//                   initial={reduce ? false : { y: "110%" }}
//                   animate={{ y: 0 }}
//                   transition={{
//                     duration: 0.9,
//                     delay: 0.3 + i * 0.12,
//                     ease: EASE,
//                   }}
//                   className={`inline-block ${word.className}`}
//                 >
//                   {word.text}
//                 </motion.span>
//               </span>
//             ))}
//           </h1>

//           <motion.p
//             initial={reduce ? false : { opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
//             className="max-w-2xl text-base leading-relaxed text-gray-300 md:text-lg"
//           >
//             A portfolio of critical infrastructure projects that power Egypt's
//             water, industry, and smart networks.
//           </motion.p>

//           {/* Project count */}
//           <motion.div
//             initial={reduce ? false : { opacity: 0, y: 15 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.7, delay: 0.8, ease: EASE }}
//             className="mt-10 flex items-center gap-4"
//           >
//             <span className="font-heading text-4xl font-bold text-white">
//               0{projects.length}
//             </span>
//             <span className="max-w-[120px] font-mono text-[10px] uppercase leading-relaxed tracking-wider text-gray-400">
//               Featured Engineering Projects
//             </span>
//           </motion.div>
//         </div>

//         {/* Animated bottom data trace */}
//         <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden">
//           {!reduce && (
//             <motion.div
//               animate={{ x: ["-100%", "200%"] }}
//               transition={{
//                 duration: 4,
//                 repeat: Infinity,
//                 ease: "linear",
//               }}
//               className="h-full w-1/2 bg-gradient-to-r from-transparent via-signal-red to-transparent"
//             />
//           )}
//         </div>
//       </section>

//       {/* ================= PROJECTS ================= */}
//       <section className="bg-industrial-grey py-16 md:py-24">
//         <div className="mx-auto max-w-7xl px-4 lg:px-8">

//           {/* Section heading */}
//           <motion.div
//             initial={reduce ? false : { opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.7, ease: EASE }}
//             className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"
//           >
//             <div>
//               <span className="mb-3 block font-mono text-[10px] uppercase tracking-[0.2em] text-signal-red">
//                 Selected Work
//               </span>
//               <h2 className="font-heading text-3xl font-bold text-text-primary md:text-4xl">
//                 Engineering in Action<span className="text-signal-red">.</span>
//               </h2>
//             </div>

//             <p className="max-w-sm text-sm leading-relaxed text-gray-500">
//               Explore our work across water infrastructure, industrial
//               automation, and intelligent networks.
//             </p>
//           </motion.div>

//           {/* Category filters */}
//           <motion.div
//             initial={reduce ? false : { opacity: 0, y: 16 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, ease: EASE }}
//             className="mb-12 flex flex-wrap gap-2"
//             role="tablist"
//             aria-label="Filter projects by category"
//           >
//             {CATEGORIES.map((category) => {
//               const active = category === activeCategory;

//               return (
//                 <button
//                   key={category}
//                   type="button"
//                   role="tab"
//                   aria-selected={active}
//                   onClick={() => setActiveCategory(category)}
//                   className={`relative rounded-full px-5 py-2.5 font-mono text-[10px] uppercase tracking-wider transition-colors duration-300 ${
//                     active
//                       ? "text-white"
//                       : "border border-gray-200 bg-white text-gray-500 hover:border-signal-red hover:text-signal-red"
//                   }`}
//                 >
//                   {active && (
//                     <motion.span
//                       layoutId="project-filter-pill"
//                       transition={{
//                         type: "spring",
//                         stiffness: 380,
//                         damping: 32,
//                       }}
//                       className="absolute inset-0 rounded-full bg-gray-700"
//                     />
//                   )}

//                   <span className="relative z-10">{category}</span>
//                 </button>
//               );
//             })}
//           </motion.div>

//           {/* Project cards */}
//           <motion.div layout={!reduce} className="space-y-8">
//             <AnimatePresence mode="popLayout" initial={false}>
//               {visible.map((project, i) => (
//                 <ProjectCard
//                   key={project.id}
//                   project={project}
//                   index={i}
//                   onOpen={setSelectedProject}
//                   reduce={reduce}
//                 />
//               ))}
//             </AnimatePresence>
//           </motion.div>

//           {/* Empty state */}
//           {visible.length === 0 && (
//             <p className="py-16 text-center text-gray-500">
//               No projects found in this category.
//             </p>
//           )}
//         </div>
//       </section>

//       {/* ================= PROJECT DETAIL MODAL ================= */}
//       <AnimatePresence>
//         {selectedProject && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.25 }}
//             className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/80 p-4 backdrop-blur-md"
//             onClick={() => setSelectedProject(null)}
//           >
//             <motion.div
//               role="dialog"
//               aria-modal="true"
//               aria-label={selectedProject.name}
//               initial={
//                 reduce ? false : { opacity: 0, scale: 0.94, y: 35 }
//               }
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               exit={
//                 reduce ? undefined : { opacity: 0, scale: 0.96, y: 20 }
//               }
//               transition={{ type: "spring", stiffness: 260, damping: 28 }}
//               className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
//               onClick={(e) => e.stopPropagation()}
//             >
//               {/* Modal images */}
//               <div className="relative">
//                 <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
//                   {selectedProject.images.map((img, i) => (
//                     <motion.div
//                       key={img}
//                       initial={
//                         reduce ? false : { opacity: 0, scale: 1.06 }
//                       }
//                       animate={{ opacity: 1, scale: 1 }}
//                       transition={{
//                         duration: 0.8,
//                         delay: 0.1 + i * 0.12,
//                         ease: EASE,
//                       }}
//                       className="h-48 overflow-hidden sm:h-64"
//                     >
//                       <img
//                         src={img}
//                         alt={`${selectedProject.name} view ${i + 1}`}
//                         className="h-full w-full object-cover"
//                       />
//                     </motion.div>
//                   ))}
//                 </div>

//                 <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent" />

//                 <button
//                   type="button"
//                   onClick={() => setSelectedProject(null)}
//                   aria-label="Close project details"
//                   className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-obsidian/70 text-white backdrop-blur transition-all duration-300 hover:rotate-90 hover:bg-signal-red"
//                 >
//                   <X className="h-4 w-4" />
//                 </button>
//               </div>

//               {/* Modal content */}
//               <motion.div
//                 variants={modalContent}
//                 initial={reduce ? false : "hidden"}
//                 animate="show"
//                 className="p-6 pt-4 md:p-9"
//               >
//                 <motion.span
//                   variants={modalItem}
//                   className="inline-block rounded-full bg-signal-red/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-signal-red"
//                 >
//                   {selectedProject.category}
//                 </motion.span>

//                 <motion.h2
//                   variants={modalItem}
//                   className="mb-5 mt-4 font-heading text-2xl font-bold text-text-primary md:text-3xl"
//                 >
//                   {selectedProject.name}
//                 </motion.h2>

//                 <motion.div
//                   variants={modalItem}
//                   className="mb-7 flex flex-wrap gap-2 text-xs text-gray-500"
//                 >
//                   <span className="flex items-center gap-2 rounded-full bg-gray-100 px-3 py-2">
//                     <MapPin className="h-3.5 w-3.5 text-signal-red" />
//                     {selectedProject.location}
//                   </span>

//                   <span className="flex items-center gap-2 rounded-full bg-gray-100 px-3 py-2">
//                     <Calendar className="h-3.5 w-3.5 text-signal-red" />
//                     {selectedProject.year}
//                   </span>
//                 </motion.div>

//                 <motion.p
//                   variants={modalItem}
//                   className="mb-4 leading-7 text-gray-600"
//                 >
//                   {selectedProject.brief}
//                 </motion.p>

//                 <motion.p
//                   variants={modalItem}
//                   className="mb-8 text-sm leading-7 text-gray-500"
//                 >
//                   {selectedProject.details}
//                 </motion.p>

//                 {/* Modal stats */}
//                 <motion.div
//                   variants={modalItem}
//                   className="grid grid-cols-1 gap-4 sm:grid-cols-2"
//                 >
//                   {selectedProject.stats.map((stat) => (
//                     <div
//                       key={stat.label}
//                       className="relative overflow-hidden rounded-xl border border-gray-200 bg-gray-50 p-5"
//                     >
//                       <span className="absolute left-0 top-0 h-[3px] w-full bg-signal-red" />

//                       <span className="block font-heading text-2xl font-bold text-signal-red">
//                         {stat.value}
//                       </span>

//                       <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider text-gray-400">
//                         {stat.label}
//                       </span>
//                     </div>
//                   ))}
//                 </motion.div>
//               </motion.div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }



















import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import {
  MapPin,
  Calendar,
  ArrowUpRight,
  X,
  MoveUpRight,
  Droplets,
  Factory,
  Activity,
} from "lucide-react";

const EASE = [0.16, 1, 0.3, 1];

const projects = [
  {
    id: 1,
    name: "Cairo Water Company — Drinking Water Plants",
    category: "Water Treatment",
    location: "Cairo, Egypt",
    year: "2014 – Present",
    brief:
      "Automation and control systems for multiple drinking water treatment plants under Cairo Water Company, achieving 55% market share of total production capacity (2.5 million m³/day).",
    details:
      "Full SCADA implementation, PLC programming using TwinCAT 3, EtherCAT-based I/O networking, custom LV control panels, and remote monitoring systems.",
    images: [
      "https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/4e9b68066_generated_f7e84957.png",
      "https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/f311b7fe2_generated_4f29f98e.png",
    ],
    stats: [
      { label: "Production Share", value: "55%" },
      { label: "Capacity", value: "2.5M m³/day" },
    ],
  },
  {
    id: 2,
    name: "IoT Smart Water Network — Cairo",
    category: "IoT / Smart Networks",
    location: "Cairo, Egypt",
    year: "2020 – Present",
    brief:
      "Complete IoT smart water network for Cairo Water Company — real-time monitoring of pressure, flow, and quality across the entire distribution network.",
    details:
      "100% implementation of the smart network project. Beckhoff IoT controllers, TwinCAT MQTT/OPC UA connectivity, cloud dashboard, and predictive analytics for leak detection.",
    images: [
      "https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/7b7f215c0_generated_f2da8719.png",
      "https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/4e9b68066_generated_f7e84957.png",
    ],
    stats: [
      { label: "Network Coverage", value: "100%" },
      { label: "Real-Time Sensors", value: "500+" },
    ],
  },
  {
    id: 3,
    name: "Wastewater Treatment Facility",
    category: "Wastewater",
    location: "Greater Cairo, Egypt",
    year: "2019 – 2022",
    brief:
      "Automation of wastewater treatment processes including biological treatment, sludge handling, and chemical dosing systems.",
    details:
      "Beckhoff CX series controllers, EtherCAT distributed I/O, redundant SCADA system, and energy-efficient drive control for pumps and blowers.",
    images: [
      "https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/f311b7fe2_generated_4f29f98e.png",
      "https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/822c3d03b_generated_d4f2061f.png",
    ],
    stats: [
      { label: "Treatment Capacity", value: "200K m³/day" },
      { label: "Energy Savings", value: "18%" },
    ],
  },
  {
    id: 4,
    name: "Industrial Manufacturing Line",
    category: "Industry",
    location: "10th of Ramadan City, Egypt",
    year: "2021 – 2023",
    brief:
      "High-speed production line automation with precise motion control, quality inspection, and MES integration.",
    details:
      "Beckhoff servo drives, TwinCAT motion control, EtherCAT real-time networking, and custom operator panels.",
    images: [
      "https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/822c3d03b_generated_d4f2061f.png",
      "https://media.base44.com/images/public/6a00ee85da5e31ea97d536d2/d53b34f07_generated_4919ccc9.png",
    ],
    stats: [
      { label: "Cycle Time", value: "<2s" },
      { label: "Uptime", value: "99.2%" },
    ],
  },
];

const CATEGORIES = ["All", ...new Set(projects.map((p) => p.category))];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

const modalContent = {
  hidden: {},
  show: {
    transition: {
      delayChildren: 0.12,
      staggerChildren: 0.08,
    },
  },
};

const modalItem = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
};

/* Reuses the blob button styles from the other website pages */
function BlobButton({ onClick, children, variant = "primary", className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`blob-btn blob-btn--${variant} ${className}`}
    >
      <span className="blob-btn__label relative z-10 flex items-center justify-center gap-3">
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
    </button>
  );
}

/* Project card */
function ProjectCard({ project, index, onOpen, reduce }) {
  const flip = index % 2 === 1;

  return (
    <motion.article
      layout={!reduce}
      variants={reveal}
      initial={reduce ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      exit={{ opacity: 0, y: 20, transition: { duration: 0.25 } }}
      className="group relative overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-1 hover:border-gray-300 hover:shadow-[0_24px_65px_rgba(0,0,0,0.09)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-5">
        {/* Project image */}
        <motion.div
          initial={reduce ? false : { opacity: 0, x: flip ? 45 : -45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          className={`relative min-h-[280px] overflow-hidden lg:col-span-2 lg:min-h-[390px] ${
            flip ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <img
            src={project.images[0]}
            alt={project.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/15" />

          <div className="absolute left-6 top-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-signal-red" />
              {project.category}
            </span>
          </div>

          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
            <span className="font-heading text-8xl font-bold leading-none text-white/30 transition-all duration-500 group-hover:translate-x-2 group-hover:text-white/60">
              {String(project.id).padStart(2, "0")}
            </span>

            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-500 group-hover:rotate-45 group-hover:border-signal-red group-hover:bg-signal-red">
              <MoveUpRight size={19} />
            </span>
          </div>

          <div className="absolute bottom-0 left-0 h-1 w-0 bg-signal-red transition-all duration-700 group-hover:w-full" />
        </motion.div>

        {/* Project information */}
        <motion.div
          initial={reduce ? false : { opacity: 0, x: flip ? -45 : 45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.18, ease: EASE }}
          className={`relative flex flex-col justify-between p-6 md:p-9 lg:col-span-3 lg:p-10 ${
            flip ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <span
            className={`absolute bottom-0 top-0 w-[3px] origin-center scale-y-0 bg-signal-red transition-transform duration-700 group-hover:scale-y-100 ${
              flip ? "right-0" : "left-0"
            }`}
          />

          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-signal-red">
                Project {String(project.id).padStart(2, "0")}
              </span>
              <span className="h-px w-12 bg-gray-200 transition-all duration-500 group-hover:w-20 group-hover:bg-signal-red" />
            </div>

            <h2 className="mb-5 max-w-xl font-heading text-2xl font-bold leading-tight text-text-primary transition-colors duration-300 group-hover:text-signal-red md:text-3xl">
              {project.name}
            </h2>

            <div className="mb-6 flex flex-wrap gap-2 text-xs text-gray-500">
              <span className="flex items-center gap-2 rounded-full bg-gray-100 px-3 py-2">
                <MapPin className="h-3.5 w-3.5 text-signal-red" />
                {project.location}
              </span>

              <span className="flex items-center gap-2 rounded-full bg-gray-100 px-3 py-2">
                <Calendar className="h-3.5 w-3.5 text-signal-red" />
                {project.year}
              </span>
            </div>

            <p className="mb-8 max-w-2xl text-sm leading-7 text-gray-500 md:text-base">
              {project.brief}
            </p>
          </div>

          {/* Project metrics */}
          <div className="border-t border-gray-100 pt-6">
            <div className="mb-8 grid grid-cols-2 gap-5">
              {project.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={reduce ? false : { opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: 0.3 + i * 0.12,
                    ease: EASE,
                  }}
                >
                  <span className="block font-heading text-2xl font-bold text-signal-red md:text-3xl">
                    {stat.value}
                  </span>
                  <span className="mt-1 block font-mono text-[9px] uppercase tracking-wider text-gray-400 md:text-[10px]">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <BlobButton
              onClick={() => onOpen(project)}
              variant="primary"
              className="min-w-[190px]"
            >
              Explore Project
              <ArrowUpRight size={17} />
            </BlobButton>
          </div>
        </motion.div>
      </div>
    </motion.article>
  );
}

/* Main page */
export default function Projects() {
  const reduce = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const visible =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;

    const onKey = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedProject]);

  return (
    <div className="overflow-hidden bg-industrial-grey">
      {/* SVG filter used by the blob buttons */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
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

      {/* ================= HERO ================= */}
      <section className="relative isolate overflow-hidden bg-[#171717] pb-24 pt-24 md:pb-32 md:pt-32">
        {/* Grid background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage: "linear-gradient(to bottom, black, transparent 90%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black, transparent 90%)",
          }}
        />

        {/* Ambient red glow */}
        {!reduce && (
          <>
            <motion.div
              aria-hidden="true"
              animate={{
                x: [0, 35, 0],
                y: [0, -20, 0],
                opacity: [0.12, 0.25, 0.12],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-signal-red/30 blur-[140px]"
            />

            <motion.div
              aria-hidden="true"
              animate={{
                x: [0, -30, 0],
                opacity: [0.04, 0.13, 0.04],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute -bottom-40 left-[15%] h-[420px] w-[420px] rounded-full bg-red-900/30 blur-[130px]"
            />
          </>
        )}

        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid items-end gap-12 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              {/* Eyebrow */}
              <motion.div
                initial={reduce ? false : { opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="mb-7 flex items-center gap-3"
              >
                <span className="h-[2px] w-10 bg-signal-red" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-signal-red">
                  Infrastructure Ledger
                </span>
              </motion.div>

              {/* Heading */}
              <h1 className="mb-7 font-heading text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">
                <span className="block overflow-hidden pb-2">
                  <motion.span
                    initial={reduce ? false : { y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, ease: EASE }}
                    className="block text-white"
                  >
                    Our
                  </motion.span>
                </span>

                <span className="block overflow-hidden pb-2">
                  <motion.span
                    initial={reduce ? false : { y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
                    className="block text-signal-red"
                  >
                    Projects<span className="text-white">.</span>
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
                className="max-w-2xl text-base leading-8 text-gray-400 md:text-lg"
              >
                A portfolio of critical infrastructure projects that power
                Egypt's water, industry, and smart networks.
              </motion.p>
            </div>

            {/* Hero side information */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
              className="relative border-l border-white/10 pl-7 lg:mb-3"
            >
              <span className="mb-5 block font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
                Our Engineering Footprint
              </span>

              <div className="flex items-end gap-4">
                <span className="font-heading text-6xl font-bold leading-none text-white md:text-7xl">
                  0{projects.length}
                </span>
                <span className="mb-1 max-w-[130px] font-mono text-[10px] uppercase leading-relaxed tracking-wider text-gray-400">
                  Featured Engineering Projects
                </span>
              </div>

              <div className="mt-7 h-px w-full bg-white/10" />

              <div className="mt-5 flex items-center gap-3 text-xs text-gray-400">
                <Activity className="h-4 w-4 text-signal-red" />
                <span>Automation · Infrastructure · Innovation</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom animated trace */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden">
          {!reduce && (
            <motion.div
              animate={{ x: ["-100%", "200%"] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear",
              }}
              className="h-full w-1/2 bg-gradient-to-r from-transparent via-signal-red to-transparent"
            />
          )}
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section className="relative bg-industrial-grey py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {/* Section heading */}
          <motion.div
            variants={reveal}
            initial={reduce ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"
          >
            <div>
              <span className="mb-3 block font-mono text-[10px] uppercase tracking-[0.2em] text-signal-red">
                Selected Work
              </span>

              <h2 className="font-heading text-3xl font-bold text-text-primary md:text-5xl">
                Engineering in Action
                <span className="text-signal-red">.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-gray-500">
              Explore our work across water infrastructure, industrial
              automation, and intelligent networks.
            </p>
          </motion.div>

          {/* Category filters */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-12 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((category) => {
              const active = category === activeCategory;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`relative overflow-hidden rounded-full px-5 py-3 font-mono text-[10px] uppercase tracking-wider transition-colors duration-300 ${
                    active
                      ? "text-white"
                      : "border border-gray-200 bg-white text-gray-500 hover:border-signal-red hover:text-signal-red"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-gray-800"
                    />
                  )}

                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </motion.div>

          {/* Project cards */}
          <motion.div layout={!reduce} className="space-y-8">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  onOpen={setSelectedProject}
                  reduce={reduce}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty state */}
          {visible.length === 0 && (
            <p className="py-16 text-center text-gray-500">
              No projects found in this category.
            </p>
          )}
        </div>
      </section>

      {/* ================= PROJECT DETAIL MODAL ================= */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.name}
              initial={
                reduce ? false : { opacity: 0, scale: 0.94, y: 35 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                reduce ? undefined : { opacity: 0, scale: 0.96, y: 20 }
              }
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal images */}
              <div className="relative">
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {selectedProject.images.map((img, i) => (
                    <motion.div
                      key={`${selectedProject.id}-${i}`}
                      initial={
                        reduce ? false : { opacity: 0, scale: 1.06 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.8,
                        delay: 0.1 + i * 0.12,
                        ease: EASE,
                      }}
                      className="h-48 overflow-hidden sm:h-64"
                    >
                      <img
                        src={img}
                        alt={`${selectedProject.name} view ${i + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  ))}
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent" />

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur transition-all duration-300 hover:rotate-90 hover:bg-signal-red"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Modal content */}
              <motion.div
                variants={modalContent}
                initial={reduce ? false : "hidden"}
                animate="show"
                className="p-6 pt-4 md:p-9"
              >
                <motion.span
                  variants={modalItem}
                  className="inline-block rounded-full bg-signal-red/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-signal-red"
                >
                  {selectedProject.category}
                </motion.span>

                <motion.h2
                  variants={modalItem}
                  className="mb-5 mt-4 font-heading text-2xl font-bold text-text-primary md:text-3xl"
                >
                  {selectedProject.name}
                </motion.h2>

                <motion.div
                  variants={modalItem}
                  className="mb-7 flex flex-wrap gap-2 text-xs text-gray-500"
                >
                  <span className="flex items-center gap-2 rounded-full bg-gray-100 px-3 py-2">
                    <MapPin className="h-3.5 w-3.5 text-signal-red" />
                    {selectedProject.location}
                  </span>

                  <span className="flex items-center gap-2 rounded-full bg-gray-100 px-3 py-2">
                    <Calendar className="h-3.5 w-3.5 text-signal-red" />
                    {selectedProject.year}
                  </span>
                </motion.div>

                <motion.p
                  variants={modalItem}
                  className="mb-4 leading-7 text-gray-600"
                >
                  {selectedProject.brief}
                </motion.p>

                <motion.p
                  variants={modalItem}
                  className="mb-8 text-sm leading-7 text-gray-500"
                >
                  {selectedProject.details}
                </motion.p>

                {/* Modal stats */}
                <motion.div
                  variants={modalItem}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                >
                  {selectedProject.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="relative overflow-hidden rounded-xl border border-gray-200 bg-gray-50 p-5"
                    >
                      <span className="absolute left-0 top-0 h-[3px] w-full bg-signal-red" />

                      <span className="block font-heading text-2xl font-bold text-signal-red">
                        {stat.value}
                      </span>

                      <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider text-gray-400">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
