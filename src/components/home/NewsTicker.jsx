import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Radio } from "lucide-react";

const newsItems = [
  {
    id: 1,
    date: "2026.05.01",
    tag: "PRODUCT",
    title: "Beckhoff Launches New MX-System Modules",
    link: "/technology/beckhoff",
  },
  {
    id: 4,
    date: "2026.03.22",
    tag: "ETHERCAT",
    title: "EtherCAT Reaches 7,000+ Member Companies Worldwide",
    link: "/technology/ethercat",
  },
  {
    id: 6,
    date: "2026.02.28",
    tag: "TWINCAT",
    title: "TwinCAT Chat Integrates AI Into Automation Engineering",
    link: "/technology/twincat",
  },
];

export default function NewsTicker() {
  return (
    <section className="relative bg-[#171717] border-y border-white/10 overflow-hidden">
      {/* Subtle red glow */}
      <div className="absolute top-0 left-0 w-64 h-full bg-signal-red/5 blur-3xl pointer-events-none" />

      <div className="relative flex items-stretch min-h-[58px]">
        {/* Live label */}
        <div className="relative z-20 flex items-center gap-3 px-5 md:px-7 bg-signal-red shrink-0 shadow-[8px_0_25px_rgba(220,38,38,0.15)]">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-70 animate-ping" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
          </span>

          <div className="flex flex-col leading-none gap-1">
            <span className="text-white font-mono text-[10px] md:text-xs font-bold tracking-[0.18em]">
              LIVE FEED
            </span>
            <span className="text-white/60 text-[8px] font-mono tracking-widest">
              LATEST UPDATES
            </span>
          </div>
        </div>

        {/* Scrolling news */}
        <div className="relative flex-1 flex items-center overflow-hidden">
          {/* Left / right fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-8 z-10 bg-gradient-to-r from-[#171717] to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 z-10 bg-gradient-to-l from-[#171717] to-transparent pointer-events-none" />

          <div className="news-track flex w-max items-center">
            {[...newsItems, ...newsItems].map((item, index) => (
              <Link
                key={`${item.id}-${index}`}
                to={item.link}
                className="news-item group relative flex items-center gap-4 px-6 md:px-9 py-4 border-r border-white/[0.07]"
              >
                {/* Date */}
                <span className="font-mono text-[10px] text-gray-500 tracking-wider group-hover:text-gray-300 transition-colors">
                  {item.date}
                </span>

                {/* Category */}
                <span className="text-[9px] font-mono font-bold tracking-widest text-signal-red bg-signal-red/10 border border-signal-red/20 px-2.5 py-1 rounded-sm group-hover:bg-signal-red group-hover:text-white transition-all duration-300">
                  {item.tag}
                </span>

                {/* Title */}
                <span className="text-xs md:text-sm text-gray-300 font-medium group-hover:text-white transition-colors duration-300">
                  {item.title}
                </span>

                {/* Animated arrow */}
                <ArrowUpRight
                  size={15}
                  className="text-gray-600 group-hover:text-signal-red group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                />

                {/* Bottom hover line */}
                {/* <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-signal-red group-hover:w-full transition-all duration-500" /> */}
              </Link>
            ))}
          </div>
        </div>

        {/* Right status indicator */}
        <div className="hidden lg:flex items-center gap-2 px-5 border-l border-white/10 shrink-0">
          <Radio size={13} className="text-signal-red animate-pulse" />
          <span className="text-[9px] text-gray-500 font-mono tracking-widest">
            SYSTEM ONLINE
          </span>
        </div>
      </div>

      <style>{`
        .news-track {
          animation: news-scroll 35s linear infinite;
          will-change: transform;
        }

        .news-item {
          flex-shrink: 0;
        }

        .news-track:hover {
          animation-play-state: paused;
        }

        @keyframes news-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .news-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}

// ******** Option 2

// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { ArrowUpRight, ChevronDown, Newspaper, X } from "lucide-react";

// const newsItems = [
//   {
//     id: 1,
//     date: "01 MAY 2026",
//     tag: "PRODUCT",
//     title: "Beckhoff Launches New MX-System Modules",
//     link: "/technology/beckhoff",
//   },
//   {
//     id: 4,
//     date: "22 MAR 2026",
//     tag: "ETHERCAT",
//     title: "EtherCAT Reaches 7,000+ Member Companies Worldwide",
//     link: "/technology/ethercat",
//   },
//   {
//     id: 6,
//     date: "28 FEB 2026",
//     tag: "TWINCAT",
//     title: "TwinCAT Chat Integrates AI Into Automation Engineering",
//     link: "/technology/twincat",
//   },
// ];

// export default function NewsTicker() {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <section className="relative z-20 bg-[#141414] border-y border-white/10">
//       {/* Accordion Header */}
//       <button
//         type="button"
//         onClick={() => setIsOpen(!isOpen)}
//         aria-expanded={isOpen}
//         className="w-full group relative overflow-hidden"
//       >
//         <div className="max-w-[1600px] mx-auto px-5 md:px-12 py-4 flex items-center justify-between gap-5">
//           <div className="flex items-center gap-4">
//             {/* Icon */}
//             <div className="relative w-10 h-10 flex items-center justify-center bg-signal-red/10 border border-signal-red/20 rounded-lg group-hover:bg-signal-red transition-all duration-300">
//               <Newspaper
//                 size={18}
//                 className="text-signal-red group-hover:text-white transition-colors"
//               />
//             </div>

//             {/* Heading */}
//             <div className="text-left">
//               <div className="flex items-center gap-2 mb-1">
//                 <span className="text-white text-xs md:text-sm font-bold tracking-[0.15em]">
//                   LATEST UPDATES
//                 </span>
//                 <span className="relative flex h-2 w-2">
//                   <span className="absolute inline-flex h-full w-full rounded-full bg-signal-red opacity-70 animate-ping" />
//                   <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-red" />
//                 </span>
//               </div>

//               <span className="text-gray-500 text-[10px] md:text-xs tracking-wide">
//                 News, innovations & company announcements
//               </span>
//             </div>
//           </div>

//           {/* Right side */}
//           <div className="flex items-center gap-3 md:gap-5">
//             <span className="hidden sm:block text-gray-500 text-[10px] font-mono tracking-widest">
//               {String(newsItems.length).padStart(2, "0")} ARTICLES
//             </span>

//             <span className="flex items-center justify-center w-9 h-9 rounded-full border border-white/10 text-gray-400 group-hover:border-signal-red group-hover:text-signal-red transition-all duration-300">
//               {isOpen ? <X size={16} /> : <ChevronDown size={17} />}
//             </span>
//           </div>
//         </div>

//         {/* Bottom accent */}
//         <div className="absolute bottom-0 left-0 w-full h-px bg-white/[0.04]" />
//       </button>

//       {/* Expandable Content */}
//       <div
//         className={`news-accordion-grid ${isOpen ? "news-accordion-open" : ""}`}
//       >
//         <div className="overflow-hidden min-h-0">
//           <div className="max-w-[1600px] mx-auto px-5 md:px-12 pb-7 pt-3">
//             {/* Panel heading */}
//             <div className="flex items-center justify-between mb-5">
//               <div className="flex items-center gap-3">
//                 <span className="w-5 h-[2px] bg-signal-red" />
//                 <span className="text-gray-400 text-[10px] font-mono tracking-[0.18em]">
//                   RECENT ANNOUNCEMENTS
//                 </span>
//               </div>

//               <span className="text-gray-600 text-[10px] font-mono">
//                 2026 / NEWSROOM
//               </span>
//             </div>

//             {/* News Cards */}
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
//               {newsItems.map((item, index) => (
//                 <Link
//                   key={item.id}
//                   to={item.link}
//                   style={{ "--item-index": index }}
//                   className="news-accordion-item group relative flex flex-col justify-between min-h-[175px] p-5 md:p-6 bg-[#1c1c1c] border border-white/[0.07] rounded-lg overflow-hidden hover:border-signal-red/40 hover:bg-[#222222] transition-all duration-300"
//                 >
//                   {/* Hover glow */}
//                   <div className="absolute -right-10 -top-10 w-32 h-32 bg-signal-red/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

//                   {/* Card top */}
//                   <div className="relative flex items-center justify-between gap-3">
//                     <span className="text-gray-500 text-[10px] font-mono tracking-wider">
//                       {item.date}
//                     </span>

//                     <span className="px-2.5 py-1 text-[9px] font-mono tracking-widest text-signal-red bg-signal-red/10 border border-signal-red/20 rounded-sm">
//                       {item.tag}
//                     </span>
//                   </div>

//                   {/* Card bottom */}
//                   <div className="relative flex items-end justify-between gap-4 mt-8">
//                     <h3 className="text-gray-300 text-sm font-medium leading-relaxed group-hover:text-white transition-colors duration-300">
//                       {item.title}
//                     </h3>

//                     <span className="shrink-0 w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-500 group-hover:bg-signal-red group-hover:border-signal-red group-hover:text-white group-hover:-translate-y-1 transition-all duration-300">
//                       <ArrowUpRight size={15} />
//                     </span>
//                   </div>

//                   {/* Card number */}
//                   <span className="absolute right-4 top-8 text-6xl font-bold text-white/[0.025] pointer-events-none">
//                     0{index + 1}
//                   </span>

//                   {/* Bottom accent */}
//                   <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-signal-red group-hover:w-full transition-all duration-500" />
//                 </Link>
//               ))}
//             </div>

//             {/* Footer */}
//             <div className="flex justify-between items-center mt-5 pt-4 border-t border-white/[0.07]">
//               <span className="text-gray-600 text-[9px] font-mono tracking-widest">
//                 EAST NEW TECHNOLOGY
//               </span>

//               <Link
//                 to="/media"
//                 className="flex items-center gap-2 text-gray-400 hover:text-signal-red text-[10px] font-semibold tracking-wider transition-colors"
//               >
//                 EXPLORE ALL NEWS
//                 <ArrowUpRight size={14} />
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>

//       <style>{`
//         .news-accordion-grid {
//           display: grid;
//           grid-template-rows: 0fr;
//           opacity: 0;
//           transition:
//             grid-template-rows 550ms cubic-bezier(0.22, 1, 0.36, 1),
//             opacity 350ms ease;
//         }

//         .news-accordion-open {
//           grid-template-rows: 1fr;
//           opacity: 1;
//         }

//         .news-accordion-item {
//           opacity: 0;
//           transform: translateY(18px);
//           transition:
//             opacity 450ms ease,
//             transform 500ms cubic-bezier(0.22, 1, 0.36, 1),
//             background-color 300ms ease,
//             border-color 300ms ease;
//           transition-delay: 0ms;
//         }

//         .news-accordion-open .news-accordion-item {
//           opacity: 1;
//           transform: translateY(0);
//           transition-delay: calc(var(--item-index) * 100ms + 150ms);
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .news-accordion-grid,
//           .news-accordion-item {
//             transition: none !important;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }
