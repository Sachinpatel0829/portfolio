import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaChevronLeft, FaPlay, FaRegClock, FaUserAlt, FaTools, FaCalendarAlt } from "react-icons/fa";
import ReactPlayer from "react-player";
import { getProjectById, getRelatedProjects } from "../data/projects";
import Navbar from "../components/layout/Navbar/Navbar";
import Footer from "../components/layout/Footer/Footer";
import Button from "../components/ui/Button";

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);

  useEffect(() => {
    const data = getProjectById(id);
    if (!data) {
      // If project not found, redirect to home
      navigate("/");
    } else {
      setProject(data);
      // Scroll to top of page
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [id, navigate]);

  if (!project) return null;

  const related = getRelatedProjects(project);

  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 pt-20">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-6 md:px-12 py-10 md:py-16">
        {/* Back Link */}
        <Link
          to="/"
          state={{ scrollTo: "portfolio" }}
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-red-500 transition-colors text-sm font-semibold mb-8 group cursor-pointer"
        >
          <FaChevronLeft className="transition-transform group-hover:-translate-x-1" size={12} />
          Back to Archives
        </Link>

        {/* Cinematic Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
          <div>
            <span className="text-red-500 font-sans text-xs md:text-sm font-bold tracking-widest uppercase mb-2 block">
              // CASE STUDY: {project.category}
            </span>
            <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              {project.title}
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool, idx) => (
              <span
                key={idx}
                className="px-3 py-1 text-xs bg-white/5 border border-white/10 text-zinc-400 rounded-full font-mono"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Immersive Video Player Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full aspect-video rounded-2xl overflow-hidden bg-zinc-900 border border-white/5 shadow-2xl mb-12"
        >
          <ReactPlayer
            url={project.videoUrl}
            width="100%"
            height="100%"
            controls
            playing
            playsinline
            config={{
              file: {
                attributes: {
                  controlsList: 'nodownload'
                }
              }
            }}
          />
        </motion.div>

        {/* Project Metadata Specs & Core Copy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          {/* Metadata Specs (Left sidebar) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 glass-card p-6 md:p-8 rounded-2xl border border-white/5 flex flex-col gap-6"
          >
            <h3 className="text-white font-sans text-lg font-bold border-b border-white/10 pb-3 uppercase tracking-wider">
              Project Specifications
            </h3>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <FaUserAlt className="text-red-500" size={14} />
                <div>
                  <span className="text-zinc-500 text-[10px] uppercase font-semibold block">Client</span>
                  <span className="text-white text-sm font-medium">{project.client}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FaTools className="text-purple-500" size={14} />
                <div>
                  <span className="text-zinc-500 text-[10px] uppercase font-semibold block">Primary Role</span>
                  <span className="text-white text-sm font-medium">{project.role}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FaRegClock className="text-red-500" size={14} />
                <div>
                  <span className="text-zinc-500 text-[10px] uppercase font-semibold block">Duration</span>
                  <span className="text-white text-sm font-medium">{project.duration}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FaCalendarAlt className="text-purple-500" size={14} />
                <div>
                  <span className="text-zinc-500 text-[10px] uppercase font-semibold block">Release Date</span>
                  <span className="text-white text-sm font-medium">{project.date}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Core Case Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8 flex flex-col gap-8 text-zinc-400 text-sm md:text-base leading-relaxed"
          >
            <div className="flex flex-col gap-3">
              <h3 className="text-white text-xl md:text-2xl font-bold font-sans">The Creative Brief</h3>
              <p>{project.description}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4 border-t border-white/5 pt-8">
              <div className="flex flex-col gap-3">
                <h4 className="text-white text-lg font-bold font-sans">The Challenge</h4>
                <p className="text-zinc-400 text-sm">{project.challenge}</p>
              </div>
              <div className="flex flex-col gap-3">
                <h4 className="text-white text-lg font-bold font-sans">The Solution</h4>
                <p className="text-zinc-400 text-sm">{project.solution}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Gallery / Behind the Scenes */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="flex flex-col gap-6 mb-16 border-t border-white/5 pt-12">
            <h3 className="text-white text-xl md:text-2xl font-bold font-sans mb-2">
              Production Stills & Timeline Snapshots
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {project.gallery.map((img, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="relative aspect-video rounded-xl overflow-hidden border border-white/5 hover:border-red-500/20 group cursor-zoom-in"
                >
                  <img
                    src={img}
                    alt={`Production still ${idx + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                    <span className="px-3 py-1 text-[10px] font-semibold bg-black/60 text-white rounded border border-white/10 font-mono">
                      STILL_{idx + 1}.RAW
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Related Projects Slider */}
        {related && related.length > 0 && (
          <div className="flex flex-col gap-8 border-t border-white/5 pt-12">
            <h3 className="text-white text-xl md:text-2xl font-bold font-sans">
              Related Productions
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((proj) => (
                <motion.div
                  key={proj.id}
                  whileHover={{ y: -6 }}
                  className="rounded-xl overflow-hidden glass-card border border-white/5 hover:border-red-500/20 shadow-md group"
                >
                  <Link to={`/project/${proj.id}`}>
                    <div className="aspect-video w-full overflow-hidden relative">
                      <img
                        src={proj.thumbnail}
                        alt={proj.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80 z-10" />
                    </div>
                    <div className="p-5">
                      <span className="text-[10px] font-mono text-zinc-500 font-bold block mb-1 uppercase tracking-wider">
                        {proj.category}
                      </span>
                      <h4 className="font-sans text-base font-bold text-white group-hover:text-red-500 transition-colors line-clamp-1">
                        {proj.title}
                      </h4>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default ProjectDetails;
