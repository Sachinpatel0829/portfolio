import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaYoutube, FaInstagram, FaLinkedinIn, FaArrowUp, FaHeart } from "react-icons/fa";

const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = (id) => {
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
    } else {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-zinc-950 border-t border-white/5 py-12 md:py-16 overflow-hidden">
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-red-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mb-12">
          {/* Brand */}
          <div className="flex flex-col items-start gap-4">
            <span className="font-display text-xl font-extrabold tracking-widest bg-gradient-to-r from-red-500 to-purple-600 bg-clip-text text-transparent">
              PM / EDIT
            </span>
            <p className="text-zinc-400 text-sm max-w-xs leading-relaxed">
              Patel Mihir — Visual Storyteller & Video Editor specializing in cinematic reels, devotional content, and aesthetic social media editing from Gujarat, India.
            </p>
            <div className="flex items-center gap-4 text-zinc-500 mt-2">
              <a href="https://instagram.com/bhoolku.17" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition-colors" aria-label="Instagram"><FaInstagram size={18} /></a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition-colors" aria-label="YouTube"><FaYoutube size={18} /></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors" aria-label="LinkedIn"><FaLinkedinIn size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold tracking-wider uppercase text-white">Navigation</h4>
            <div className="flex flex-col gap-2">
              {["about", "services", "reels", "portfolio", "testimonials", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => handleLinkClick(section)}
                  className="text-zinc-400 hover:text-red-500 transition-colors text-sm text-left capitalize cursor-pointer"
                >
                  {section === "reels" ? "Featured Reels" : section}
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold tracking-wider uppercase text-white">Services</h4>
            <div className="flex flex-col gap-2">
              {[
                "Cinematic Video Editing",
                "Instagram Reels",
                "Devotional Content",
                "YouTube Editing",
                "Color Grading",
                "Motion Graphics",
              ].map((service) => (
                <button
                  key={service}
                  onClick={() => handleLinkClick("services")}
                  className="text-zinc-400 hover:text-red-500 transition-colors text-sm text-left cursor-pointer"
                >
                  {service}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-white/5 gap-4">
          <p className="text-zinc-500 text-xs flex items-center gap-1">
            © {new Date().getFullYear()} Patel Mihir. Crafted with{" "}
            <FaHeart className="text-red-500 inline mx-0.5" size={10} /> from Gujarat, India.
          </p>
          <button
            onClick={handleBackToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/15 text-zinc-400 hover:text-white transition-all text-xs cursor-pointer group"
          >
            Back to Top
            <FaArrowUp size={10} className="transition-transform group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
