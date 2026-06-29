import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaPlay, FaVolumeMute, FaVolumeUp } from "react-icons/fa";
import ReactPlayer from "react-player";

const VideoCard = ({ project, onClickPlay }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const playerRef = useRef(null);

  const { id, title, category, videoUrl, thumbnail, duration, client, software } = project;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsMuted(true);
      }}
      className="relative flex flex-col group rounded-xl overflow-hidden glass-card hover:border-red-500/30 shadow-lg hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] cursor-pointer"
    >
      {/* Media container */}
      <div className="relative aspect-video w-full overflow-hidden bg-zinc-900">
        {/* Static Thumbnail */}
        <img
          src={thumbnail}
          alt={title}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out z-10 ${
            isHovered ? "opacity-0 scale-105" : "opacity-100 scale-100"
          }`}
          loading="lazy"
        />

        {/* Hover Autoplay Video */}
        {isHovered && (
          <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
            <ReactPlayer
              ref={playerRef}
              url={videoUrl}
              width="100%"
              height="100%"
              playing={isHovered}
              loop
              muted={isMuted}
              playsinline
              config={{
                file: {
                  attributes: {
                    style: { width: "100%", height: "100%", objectFit: "cover" },
                  },
                },
              }}
            />
          </div>
        )}

        {/* Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80 z-20" />

        {/* Floating Quick Action Overlay */}
        <div className="absolute inset-0 z-30 flex flex-col justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex justify-between items-start">
            <span className="px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase bg-red-600 text-white rounded-full">
              {category}
            </span>
            <span className="px-2 py-0.5 text-xs bg-black/60 backdrop-blur-md rounded text-zinc-300 font-mono">
              {duration}
            </span>
          </div>

          <div className="flex justify-between items-center w-full">
            {/* Audio Toggle (only visible when hovered) */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsMuted(!isMuted);
              }}
              className="p-2 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/10 hover:border-white/30 transition-all pointer-events-auto cursor-pointer"
              title={isMuted ? "Unmute Preview" : "Mute Preview"}
            >
              {isMuted ? <FaVolumeMute size={12} /> : <FaVolumeUp size={12} />}
            </button>

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (onClickPlay) onClickPlay(videoUrl, title);
              }}
              className="p-3 rounded-full bg-white text-zinc-950 hover:bg-red-500 hover:text-white transition-all transform hover:scale-110 pointer-events-auto cursor-pointer shadow-lg"
              title="Open Cinema Player"
            >
              <FaPlay size={14} className="ml-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Metadata Detail Container */}
      <div className="p-5 flex flex-col flex-grow z-20">
        <div className="flex items-center gap-2 text-zinc-400 text-xs mb-2">
          <span className="font-semibold text-zinc-300">{client}</span>
          <span>•</span>
          <span>{software.split(",")[0]}</span>
        </div>
        <h3 className="font-sans text-lg font-bold text-white group-hover:text-red-500 transition-colors mb-2 line-clamp-1">
          {title}
        </h3>
        
        {/* Link to detail page */}
        <Link 
          to={`/project/${id}`} 
          className="mt-auto text-xs font-semibold tracking-wider uppercase text-red-500 hover:text-red-400 flex items-center gap-1 group/link"
        >
          View Case Study
          <span className="transition-transform group-hover/link:translate-x-1">→</span>
        </Link>
      </div>
    </motion.div>
  );
};

export default VideoCard;
