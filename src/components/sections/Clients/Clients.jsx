import React from "react";

// Real content categories Mihir works with
const clientNames = [
  "DEVOTIONAL REELS",
  "INSTAGRAM CONTENT",
  "YOUTUBE EDITING",
  "MUSIC VISUALS",
  "BRAND PROMOTIONS",
  "EVENT HIGHLIGHTS",
  "WEDDING FILMS",
  "SOCIAL MEDIA EDITS",
  "COLOR GRADING",
  "MOTION GRAPHICS",
];

const Clients = () => {
  const infiniteList = [...clientNames, ...clientNames];

  return (
    <section
      aria-label="Content specialties"
      className="relative bg-zinc-950 py-8 border-y border-white/5 overflow-hidden select-none"
    >
      {/* Edge fade */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-zinc-950 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-zinc-950 to-transparent z-10 pointer-events-none" />

      <div className="flex w-full overflow-hidden">
        <div className="flex gap-12 md:gap-20 animate-infinite-scroll whitespace-nowrap py-3 shrink-0">
          {infiniteList.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-center font-display text-xs md:text-sm font-bold tracking-[0.2em] text-zinc-600 hover:text-zinc-400 transition-colors uppercase cursor-default"
            >
              <span className="text-red-500/40 mr-3">✦</span>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
