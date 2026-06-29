import React from "react";
import { motion } from "framer-motion";
import SectionTitle from "../../ui/SectionTitle";

// Mihir's actual skills with real percentages
const skillsData = [
  { name: "Premiere Pro", percentage: 95, strokeColor: "stroke-[#9999ff]" },
  { name: "After Effects", percentage: 90, strokeColor: "stroke-[#c278ff]" },
  { name: "DaVinci Resolve", percentage: 85, strokeColor: "stroke-[#f2c94c]" },
  { name: "Photoshop", percentage: 80, strokeColor: "stroke-[#31a8ff]" },
  { name: "CapCut Pro", percentage: 95, strokeColor: "stroke-[#ff6b6b]" },
  { name: "Color Grading", percentage: 90, strokeColor: "stroke-[#f7971e]" },
  { name: "Sound Design", percentage: 85, strokeColor: "stroke-[#56ab2f]" },
  { name: "Motion Graphics", percentage: 80, strokeColor: "stroke-[#a855f7]" },
  { name: "Storytelling", percentage: 95, strokeColor: "stroke-[#ef4444]" },
];

const radius = 40;
const circumference = 2 * Math.PI * radius;

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative bg-zinc-950 py-20 md:py-32 overflow-hidden border-t border-white/5"
    >
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-red-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <SectionTitle
          title="Technical Proficiency"
          subtitle="Skills & Software Mastery"
          align="center"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9 gap-4 md:gap-6 justify-center">
          {skillsData.map((skill, index) => {
            const offset = circumference - (skill.percentage / 100) * circumference;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.07, ease: "easeOut" }}
                whileHover={{ y: -4, scale: 1.05 }}
                className="flex flex-col items-center p-4 md:p-5 rounded-2xl glass-card hover:bg-white/5 border border-white/5 hover:border-red-500/20 transition-all duration-300"
              >
                {/* SVG Circle */}
                <div className="relative w-20 h-20 md:w-22 md:h-22 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 96 96">
                    <circle
                      cx="48"
                      cy="48"
                      r={radius}
                      fill="transparent"
                      className="stroke-zinc-800"
                      strokeWidth="6"
                    />
                    <motion.circle
                      cx="48"
                      cy="48"
                      r={radius}
                      fill="transparent"
                      className={skill.strokeColor}
                      strokeWidth="6"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      whileInView={{ strokeDashoffset: offset }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.6, delay: index * 0.07 + 0.2, ease: "easeOut" }}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute font-display text-base font-bold text-white">
                    {skill.percentage}%
                  </span>
                </div>

                <span className="mt-3 font-sans text-[10px] md:text-xs font-bold text-zinc-300 text-center leading-snug">
                  {skill.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
