import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaPlay, FaEnvelope } from "react-icons/fa";
import { HiOutlineChevronDown } from "react-icons/hi";
import Button from "../../ui/Button";
import Counter from "../../ui/Counter";
import Modal from "../../ui/Modal";

const Hero = () => {
  const [modalOpen, setModalOpen] = useState(false);

  // Cinematic background video
  const bgVideoUrl = "https://assets.mixkit.co/videos/preview/mixkit-photographer-taking-photos-of-neon-lights-at-night-42218-large.mp4";
  // Replace with Mihir's actual showreel link
  const showreelVideoUrl = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";

  const handleScrollClick = () => {
    const nextSection = document.getElementById("about");
    if (nextSection) nextSection.scrollIntoView({ behavior: "smooth" });
  };

  const handleHireClick = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center justify-center bg-black overflow-hidden select-none"
    >
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-105 brightness-50"
          aria-hidden="true"
        >
          <source src={bgVideoUrl} type="video/mp4" />
        </video>
      </div>

      {/* Dark Cinematic Overlays */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/50 via-zinc-950/60 to-zinc-950" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/30 via-transparent to-black/30" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-24 md:pt-32 pb-24 flex flex-col items-center text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6 max-w-4xl"
        >
          {/* Tagline */}
          <motion.div variants={itemVariants} className="flex items-center gap-2">
            <span className="h-2 w-2 bg-red-500 rounded-full animate-ping" />
            <span className="font-sans text-xs md:text-sm font-bold tracking-[0.25em] text-zinc-400 uppercase">
              PATEL MIHIR // VISUAL STORYTELLER
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tight text-white uppercase leading-none"
          >
            CRAFTING{" "}
            <span className="bg-gradient-to-r from-red-500 to-purple-600 bg-clip-text text-transparent">
              STORIES
            </span>{" "}
            IN MOTION
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="font-sans text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl font-light leading-relaxed"
          >
            Passionate video editor specializing in cinematic reels, devotional content, and aesthetic social media edits — transforming raw footage into stories that connect.
          </motion.p>

          {/* Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center mt-4">
            <Button
              onClick={() => setModalOpen(true)}
              variant="primary"
              size="lg"
              icon={<FaPlay size={12} />}
              iconPosition="left"
            >
              Watch Showreel
            </Button>
            <Button
              onClick={handleHireClick}
              variant="secondary"
              size="lg"
              icon={<FaEnvelope size={14} />}
              iconPosition="left"
            >
              Hire Me
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-10 mt-12 md:mt-20 border-t border-white/10 pt-10 w-full max-w-4xl"
          >
            <div className="flex flex-col items-center">
              <span className="font-display text-2xl md:text-4xl font-black text-white">
                <Counter to={150} suffix="+" />
              </span>
              <span className="text-zinc-500 text-[10px] md:text-xs tracking-wider uppercase font-semibold mt-2">
                Creative Projects
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-display text-2xl md:text-4xl font-black text-white">
                <Counter to={36} suffix="+" />
              </span>
              <span className="text-zinc-500 text-[10px] md:text-xs tracking-wider uppercase font-semibold mt-2">
                Published Reels
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-display text-2xl md:text-4xl font-black text-white">
                <Counter to={100} suffix="K+" />
              </span>
              <span className="text-zinc-500 text-[10px] md:text-xs tracking-wider uppercase font-semibold mt-2">
                Monthly Views
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-display text-2xl md:text-4xl font-black text-white">
                <Counter to={3} suffix="+" />
              </span>
              <span className="text-zinc-500 text-[10px] md:text-xs tracking-wider uppercase font-semibold mt-2">
                Years Experience
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 2, duration: 1.5, repeat: Infinity }}
        onClick={handleScrollClick}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 p-2 text-zinc-400 hover:text-white transition-colors cursor-pointer"
        aria-label="Scroll Down"
      >
        <HiOutlineChevronDown size={28} />
      </motion.button>

      {/* Showreel Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        videoUrl={showreelVideoUrl}
        title="Patel Mihir — Visual Storyteller Showreel"
      />
    </section>
  );
};

export default Hero;
