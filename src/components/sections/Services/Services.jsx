import React from "react";
import { motion } from "framer-motion";
import {
  FaCut, FaInstagram, FaYoutube, FaHeart, FaPalette,
  FaVolumeUp, FaMagic, FaBullhorn, FaFilm
} from "react-icons/fa";
import SectionTitle from "../../ui/SectionTitle";

const servicesData = [
  {
    icon: <FaCut size={24} className="text-red-500" />,
    title: "Cinematic Video Editing",
    software: "Premiere Pro / After Effects",
    desc: "Professional long-form and short-form video editing with cinematic pacing, smooth transitions, and compelling visual storytelling that keeps viewers hooked.",
  },
  {
    icon: <FaInstagram size={24} className="text-purple-400" />,
    title: "Instagram Reels Editing",
    software: "CapCut Pro / Premiere Pro",
    desc: "High-retention vertical reels with fast cuts, beat-synced transitions, text overlays, and hooks designed to maximize engagement and follower growth.",
  },
  {
    icon: <FaYoutube size={24} className="text-red-500" />,
    title: "YouTube Video Editing",
    software: "Premiere Pro / After Effects",
    desc: "Full YouTube video production — intro, chapter transitions, lower thirds, end screens, thumbnails, and polished color grading for a professional channel look.",
  },
  {
    icon: <FaHeart size={24} className="text-purple-400" />,
    title: "Devotional Video Editing",
    software: "Premiere Pro / DaVinci Resolve",
    desc: "Emotionally resonant devotional content with spiritual aesthetics, warm color grades, smooth transitions, and music synchronization that touches the soul.",
  },
  {
    icon: <FaPalette size={24} className="text-red-500" />,
    title: "Color Grading",
    software: "DaVinci Resolve / Premiere Pro",
    desc: "Professional color correction and creative grading — from cinematic film looks to vibrant aesthetic styles. LUT creation and HDR finishing for premium output.",
  },
  {
    icon: <FaMagic size={24} className="text-purple-400" />,
    title: "Motion Graphics",
    software: "After Effects",
    desc: "Dynamic text animations, logo reveals, lower thirds, kinetic typography, and custom motion graphics that elevate your video production quality.",
  },
  {
    icon: <FaVolumeUp size={24} className="text-red-500" />,
    title: "Sound Design",
    software: "Adobe Audition / Premiere Pro",
    desc: "Complete audio production — music selection, sound effects, foley, voice enhancement, background noise removal, and final mix mastering.",
  },
  {
    icon: <FaBullhorn size={24} className="text-purple-400" />,
    title: "Promotional Videos",
    software: "Premiere Pro / After Effects",
    desc: "Result-driven promotional content for brands, businesses, and products. Clear messaging, strong visuals, and compelling calls-to-action optimized for conversions.",
  },
  {
    icon: <FaFilm size={24} className="text-red-500" />,
    title: "Event & Wedding Highlights",
    software: "Premiere Pro / DaVinci Resolve",
    desc: "Beautifully crafted event recap and wedding highlight films. Cinematic storytelling that preserves your precious memories with warmth and elegance.",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative bg-zinc-950 py-20 md:py-32 overflow-hidden border-t border-white/5"
    >
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-red-500/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-purple-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <SectionTitle
          title="What I Offer"
          subtitle="Services & Expertise"
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="relative p-7 rounded-2xl overflow-hidden glass-card group border border-white/5 hover:border-red-500/20 shadow-md"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ background: "radial-gradient(circle at 50% 50%, rgba(239, 68, 68, 0.06) 0%, transparent 70%)" }}
              />

              {/* Icon */}
              <div className="p-3.5 w-fit rounded-xl bg-white/5 border border-white/10 mb-5 group-hover:bg-red-500 group-hover:border-red-500 group-hover:scale-110 transition-all duration-300">
                {service.icon}
              </div>

              <h3 className="font-sans text-lg font-bold text-white mb-1.5 group-hover:text-red-400 transition-colors">
                {service.title}
              </h3>
              <span className="text-[10px] font-mono text-zinc-500 font-semibold uppercase tracking-wider block mb-3">
                {service.software}
              </span>
              <p className="text-zinc-400 text-sm leading-relaxed">{service.desc}</p>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-red-600 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
