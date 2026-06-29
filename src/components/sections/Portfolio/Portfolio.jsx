import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { projectsData } from "../../../data/projects";
import SectionTitle from "../../ui/SectionTitle";

// Categories matching Mihir's real project categories
const categories = ["All", "Instagram", "Social Media", "Music", "Commercial", "Events"];

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter(
          (project) => project.category.toLowerCase() === activeFilter.toLowerCase()
        );

  return (
    <section
      id="portfolio"
      className="relative bg-zinc-950 py-20 md:py-32 overflow-hidden border-t border-white/5"
    >
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-red-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <SectionTitle title="Creative Archive" subtitle="My Portfolio" align="center" />

        {/* Filter Tabs */}
        <div className="flex justify-center items-center flex-wrap gap-2 md:gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-xs md:text-sm font-semibold whitespace-nowrap transition-all duration-300 cursor-pointer ${
                activeFilter === cat
                  ? "bg-red-600 text-white shadow-lg shadow-red-500/20"
                  : "bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white border border-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="break-inside-avoid relative rounded-xl overflow-hidden glass-card group border border-white/5 hover:border-red-500/20 shadow-md"
              >
                <Link to={`/project/${project.id}`} aria-label={`View ${project.title} case study`}>
                  {/* Thumbnail */}
                  <div className="relative overflow-hidden w-full bg-zinc-900">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 z-10" />
                  </div>

                  {/* Hover Overlay Metadata */}
                  <div className="absolute inset-0 z-20 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center gap-2 text-zinc-300 text-xs mb-1.5">
                      <span className="px-2 py-0.5 bg-red-600 text-white rounded text-[10px] font-bold uppercase tracking-wider">
                        {project.category}
                      </span>
                      <span className="font-mono">{project.duration}</span>
                    </div>
                    <h4 className="font-sans text-base font-bold text-white mb-1.5 leading-tight">
                      {project.title}
                    </h4>
                    <span className="text-[11px] font-semibold tracking-wider uppercase text-red-400 flex items-center gap-1">
                      View Case Study →
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-zinc-500">
            No projects found in this category.
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;
