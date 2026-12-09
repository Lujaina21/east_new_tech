// import React from "react";

// const partners = [
//   { name: "Beckhoff Automation", initials: "BA" },
//   { name: "Cairo Water Company", initials: "CWC" },
//   { name: "Holding Company for Water", initials: "HCWW" },
//   { name: "National Water Authority", initials: "NWA" },
//   { name: "Eastern Company S.A.E", initials: "SAE" },
//   { name: "Eurotools and Automation", initials: "EURO" },
//   { name: "ARIA Technologies", initials: "ARIA" },
// ];

// export default function SuccessPartners() {
//   return (
//     <section className="relative overflow-hidden bg-[#f8f9fb] py-20 md:py-24 border-y border-gray-200">
//       {/* Background decoration */}
//       <div className="absolute top-0 left-0 w-64 h-64 bg-red-500/[0.03] rounded-full blur-3xl" />
//       <div className="absolute bottom-0 right-0 w-72 h-72 bg-gray-500/[0.05] rounded-full blur-3xl" />

//       <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
//         {/* Section heading */}
//         <div className="text-center mb-14">
//           <div className="inline-flex items-center gap-3 mb-3">
//             <span className="w-8 h-[2px] bg-[#e31e24]" />
//             <span className="font-mono text-xs font-semibold text-[#e31e24] tracking-[0.3em] uppercase">
//               Trusted By
//             </span>
//             <span className="w-8 h-[2px] bg-[#e31e24]" />
//           </div>

//           <h2 className="font-heading font-bold text-3xl md:text-4xl text-[#171717] tracking-tight">
//             Success Partners
//           </h2>

//           <p className="text-gray-500 text-sm md:text-base mt-3 max-w-xl mx-auto">
//             Building strong partnerships through innovation, technology, and
//             shared success.
//           </p>

//           <div className="w-12 h-1 bg-[#e31e24] mx-auto mt-5 rounded-full animate-pulse" />
//         </div>

//         {/* Infinite marquee */}
//         <div className="relative overflow-hidden group py-6 -my-6">
//           {/* Side fade */}
//           <div className="absolute inset-y-0 left-0 w-16 md:w-28 bg-gradient-to-r from-[#f8f9fb] to-transparent z-10 pointer-events-none" />
//           <div className="absolute inset-y-0 right-0 w-16 md:w-28 bg-gradient-to-l from-[#f8f9fb] to-transparent z-10 pointer-events-none" />

//           <div className="flex w-max animate-partner-scroll group-hover:[animation-play-state:paused]">
//             {[0, 1].map((group) => (
//               <div
//                 key={group}
//                 className="flex shrink-0 items-center gap-5 md:gap-7 px-3"
//                 aria-hidden={group === 1}
//               >
//                 {partners.map((partner) => (
//                   <div
//                     key={partner.name}
//                     className="partner-card group/card flex flex-col items-center justify-center
//                     w-44 h-28 md:w-52 md:h-32 px-4
//                     bg-white border border-gray-200 rounded-xl
//                     shadow-sm transition-all duration-500
//                     hover:-translate-y-2 hover:border-[#e31e24]/40
//                     hover:shadow-[0_12px_35px_rgba(227,30,36,0.10)]"
//                   >
//                     <span
//                       className="font-heading font-extrabold text-2xl md:text-3xl text-gray-300
//                     transition-all duration-500 group-hover/card:text-[#e31e24]"
//                     >
//                       {partner.initials}
//                     </span>

//                     <span
//                       className="mt-3 text-center font-mono text-[9px] md:text-[10px]
//                     tracking-wide text-gray-400 leading-relaxed
//                     transition-colors duration-300 group-hover/card:text-gray-800"
//                     >
//                       {partner.name}
//                     </span>

//                     <span
//                       className="w-0 h-[2px] bg-[#e31e24] mt-2
//                     transition-all duration-500 group-hover/card:w-10"
//                     />
//                   </div>
//                 ))}
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Bottom caption */}
//         <div className="flex items-center justify-center gap-3 mt-10">
//           <span className="w-6 h-px bg-gray-300" />
//           <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-gray-400">
//             Stronger Together · Moving Forward
//           </span>
//           <span className="w-6 h-px bg-gray-300" />
//         </div>
//       </div>

//       {/* Animation styles */}
//       <style>{`
//         @keyframes partner-scroll {
//           from {
//             transform: translateX(0);
//           }
//           to {
//             transform: translateX(-50%);
//           }
//         }

//         .animate-partner-scroll {
//           animation: partner-scroll 35s linear infinite;
//           will-change: transform;
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .animate-partner-scroll {
//             animation: none;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }

import React from "react";

const partners = [
  {
    name: "Beckhoff Automation",
    logo: "/images/beckhoff.png",
  },
  {
    name: "Cairo Water Company",
    logo: "/images/cwc.jpeg",
  },
  { name: "Holding Company for Water", logo: "/images/hcww.png" },
  { name: "National Water Authority", logo: "/images/nwa.png" },
  { name: "Eastern Company S.A.E", logo: "/images/sae.png" },
  { name: "Eurotools and Automation", logo: "/images/euroTools.png" },
  {
    name: "ARIA Technologies",
    logo: "/images/aria.jpg",
  },
];

export default function SuccessPartners() {
  return (
    <section className="relative overflow-hidden bg-[#f8f9fb] py-20 md:py-24 border-y border-gray-200">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-red-500/[0.03] rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-gray-500/[0.05] rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        {/* Section heading */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 h-[2px] bg-[#e31e24]" />
            <span className="font-mono text-xs font-semibold text-[#e31e24] tracking-[0.3em] uppercase">
              Trusted By
            </span>
            <span className="w-8 h-[2px] bg-[#e31e24]" />
          </div>

          <h2 className="font-heading font-bold text-3xl md:text-4xl text-[#171717] tracking-tight">
            Success Partners
          </h2>

          <p className="text-gray-500 text-sm md:text-base mt-3 max-w-xl mx-auto">
            Building strong partnerships through innovation, technology, and
            shared success.
          </p>

          <div className="w-12 h-1 bg-[#e31e24] mx-auto mt-5 rounded-full animate-pulse" />
        </div>

        {/* Infinite marquee */}
        <div className="relative overflow-hidden group py-6 -my-6">
          {/* Side fade */}
          <div className="absolute inset-y-0 left-0 w-16 md:w-28 bg-gradient-to-r from-[#f8f9fb] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 md:w-28 bg-gradient-to-l from-[#f8f9fb] to-transparent z-10 pointer-events-none" />

          <div className="flex w-max animate-partner-scroll group-hover:[animation-play-state:paused]">
            {[0, 1].map((group) => (
              <div
                key={group}
                className="flex shrink-0 items-center gap-5 md:gap-7 px-3"
                aria-hidden={group === 1}
              >
                {partners.map((partner) => (
                  <div
                    key={partner.name}
                    className="partner-card group/card flex flex-col items-center justify-center
                    w-48 h-36 md:w-56 md:h-40 px-5 py-4
                    bg-white border border-gray-200 rounded-xl
                    shadow-sm transition-all duration-500
                    hover:-translate-y-2 hover:border-[#e31e24]/40
                    hover:shadow-[0_12px_35px_rgba(227,30,36,0.10)]"
                  >
                    {/* Partner logo */}
                    <div className="flex items-center justify-center w-full h-20 md:h-24">
                      {partner.logo ? (
                        <img
                          src={partner.logo}
                          alt={`${partner.name} logo`}
                          className="max-w-full max-h-full w-auto h-auto object-contain
                          transition-all duration-500
                          group-hover/card:scale-105"
                        />
                      ) : (
                        <span
                          className="font-heading font-extrabold text-2xl md:text-3xl text-gray-300
                        transition-all duration-500 group-hover/card:text-[#e31e24]"
                        >
                          {partner.initials}
                        </span>
                      )}
                    </div>

                    {/* Partner name */}
                    <span
                      className="mt-3 text-center font-mono text-[9px] md:text-[10px]
                    tracking-wide text-gray-500 leading-relaxed
                    transition-colors duration-300 group-hover/card:text-gray-900"
                    >
                      {partner.name}
                    </span>

                    {/* Hover underline */}
                    <span
                      className="w-0 h-[2px] bg-[#e31e24] mt-2
                    transition-all duration-500 group-hover/card:w-10"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom caption */}
        <div className="flex items-center justify-center gap-3 mt-10">
          <span className="w-6 h-px bg-gray-300" />
          <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-gray-400">
            Stronger Together · Moving Forward
          </span>
          <span className="w-6 h-px bg-gray-300" />
        </div>
      </div>

      {/* Animation styles */}
      <style>{`
        @keyframes partner-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .animate-partner-scroll {
          animation: partner-scroll 35s linear infinite;
          will-change: transform;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-partner-scroll {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
