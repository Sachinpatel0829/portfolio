import React, { useState } from "react";
import { motion } from "framer-motion";
import { projectsData } from "../../../data/projects";
import VideoCard from "../../ui/VideoCard";
import SectionTitle from "../../ui/SectionTitle";
import Modal from "../../ui/Modal";

const FeaturedReels = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState("");
  const [currentTitle, setCurrentTitle] = useState("");

  // Select 3 featured projects for the Netflix-style main showcase row
  const featuredProjects = projectsData.slice(0, 3);

  const handlePlayVideo = (url, title) => {
    setCurrentVideoUrl(url);
    setCurrentTitle(title);
    setModalOpen(true);
  };

  return (
    <section id="reels" className="relative bg-zinc-950 py-20 md:py-32 overflow-hidden border-t border-white/5">
      {/* Dynamic glow lighting */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <SectionTitle
          title="Featured Showcases"
          subtitle="Netflix-Style Cinema Rows"
          align="left"
        />

        {/* Cinematic Grid Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <VideoCard
              key={project.id}
              project={project}
              onClickPlay={handlePlayVideo}
            />
          ))}
        </div>
      </div>

      {/* Video Modal Player */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        videoUrl={currentVideoUrl}
        title={currentTitle}
      />
    </section>
  );
};

export default FeaturedReels;
