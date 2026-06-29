import React from "react";
import { motion } from "framer-motion";
import { FaAward, FaCalendarAlt, FaFilm, FaHeart } from "react-icons/fa";
import SectionTitle from "../../ui/SectionTitle";

const timelineData = [
  {
    year: "2024 - Present",
    role: "Freelance Video Editor & Reel Creator",
    company: "Self-Employed / Clients",
    desc: "Creating cinematic devotional reels, high-retention social media edits, and promotional videos for brands and creators. Building an engaged audience of 5.8K+ followers on Instagram.",
    icon: <FaFilm className="text-red-500" size={14} />,
  },
  {
    year: "2023 - 2024",
    role: "Content Creator & Video Editor",
    company: "Freelance Projects",
    desc: "Developed expertise in fast-paced Reels editing, motion graphics, and color grading. Delivered music visuals, promotional content, and event highlights for various clients.",
    icon: <FaHeart className="text-purple-500" size={14} />,
  },
  {
    year: "2022 - 2023",
    role: "Self-Taught Video Editor",
    company: "Learning & Personal Projects",
    desc: "Began the video editing journey — mastering Adobe Premiere Pro, After Effects, and CapCut Pro through consistent practice, online courses, and creative experimentation.",
    icon: <FaCalendarAlt className="text-red-500" size={14} />,
  },
];

const awardsData = [
  {
    title: "5.8K+ Instagram Followers",
    host: "Instagram @bhoolku.17",
    desc: "Organically grew a dedicated audience through consistent, high-quality devotional and aesthetic reel content.",
  },
  {
    title: "100K+ Monthly Reel Views",
    host: "Social Media Milestone",
    desc: "Achieved consistent 100K+ monthly reach through cinematic storytelling and high-retention editing techniques.",
  },
  {
    title: "36+ Published Reels",
    host: "Portfolio Milestone",
    desc: "Delivered over 36 polished reels across devotional, lifestyle, music, and promotional content categories.",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative bg-zinc-950 py-20 md:py-32 overflow-hidden border-t border-white/5"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-purple-600/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-red-600/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <SectionTitle
          title="About Patel Mihir"
          subtitle="The Visual Storyteller"
          align="left"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Portrait Column */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl group"
            >
              {/* Gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60 z-10" />
              <div className="absolute inset-0 bg-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />

              {/* Profile image */}
              <img
                src="public/images/mehir.jpeg"
                alt="Patel Mihir — Visual Storyteller & Video Editor"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />

              {/* Name Tag Overlay */}
              <div className="absolute bottom-6 left-6 right-6 z-20">
                <div className="glass-panel px-4 py-3 rounded-xl">
                  <p className="text-white font-bold text-lg font-sans">
                    Patel Mihir
                  </p>
                  <p className="text-red-400 text-xs font-semibold tracking-wider mt-0.5">
                    Visual Storyteller • Video Editor • Reel Creator
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Quick Info Cards */}
            <div className="grid grid-cols-2 gap-4 mt-6 w-full">
              {[
                { label: "Location", value: "Gujarat, India" },
                { label: "Experience", value: "3+ Years" },
                { label: "Speciality", value: "Reels & Devotional" },
                { label: "Followers", value: "5.8K+ Instagram" },
              ].map((info, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.5 }}
                  className="glass-card p-4 rounded-xl text-center border border-white/5"
                >
                  <p className="text-red-400 text-[10px] uppercase tracking-wider font-bold">
                    {info.label}
                  </p>
                  <p className="text-white text-sm font-semibold mt-1">
                    {info.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bio & Timeline Column */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-4 text-zinc-400 text-sm md:text-base leading-relaxed"
            >
              <h3 className="text-white text-xl md:text-2xl font-bold font-sans">
                Transforming raw footage into stories that connect.
              </h3>
              <p>
                I'm{" "}
                <strong className="text-white font-medium">Patel Mihir</strong>,
                a passionate visual storyteller specializing in cinematic video
                editing, devotional content, and aesthetic social media reels. I
                transform raw footage into engaging stories using creative
                editing, color grading, and motion design.
              </p>
              <p>
                My goal is to create videos that genuinely connect with
                audiences and leave a lasting impression. Whether it's a
                spiritual devotional reel, a high-energy promotional video, or a
                music visual — I bring cinematic quality and emotional depth to
                every project.
              </p>
              <p>
                Based in{" "}
                <strong className="text-white font-medium">
                  Gujarat, India
                </strong>
                , I work with creators, brands, and individuals remotely across
                all time zones.
              </p>
            </motion.div>

            {/* Timeline */}
            <div className="flex flex-col gap-6">
              <h4 className="text-white text-lg font-bold font-sans border-b border-white/10 pb-3">
                My Journey
              </h4>
              <div className="relative border-l border-zinc-800 ml-4 flex flex-col gap-8">
                {timelineData.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="relative pl-8 group"
                  >
                    <div className="absolute -left-[17px] top-1 p-2 rounded-full bg-zinc-900 border border-zinc-800 group-hover:border-red-500 transition-colors z-10 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <span className="text-xs font-mono text-zinc-500 font-bold block mb-1">
                      {item.year}
                    </span>
                    <h5 className="text-white text-base font-bold group-hover:text-red-500 transition-colors">
                      {item.role}
                    </h5>
                    <span className="text-zinc-400 text-xs font-medium block mt-0.5">
                      {item.company}
                    </span>
                    <p className="text-zinc-500 text-xs md:text-sm leading-relaxed mt-2 max-w-xl">
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="flex flex-col gap-6">
              <h4 className="text-white text-lg font-bold font-sans border-b border-white/10 pb-3">
                Milestones & Achievements
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {awardsData.map((award, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="glass-card hover:bg-white/5 hover:border-red-500/20 p-5 rounded-xl flex flex-col justify-between border border-white/5"
                  >
                    <div className="flex flex-col gap-2">
                      <FaAward className="text-red-500" size={18} />
                      <h5 className="text-white text-sm font-bold mt-2">
                        {award.title}
                      </h5>
                      <span className="text-zinc-500 text-[10px] font-mono uppercase">
                        {award.host}
                      </span>
                    </div>
                    <p className="text-zinc-400 text-xs mt-3 leading-relaxed">
                      {award.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
