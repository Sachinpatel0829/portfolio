import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaYoutube, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import Button from "../../ui/Button";

const navigationLinks = [
  { name: "Home", id: "hero" },
  { name: "About", id: "about" },
  { name: "Services", id: "services" },
  { name: "Reels", id: "reels" },
  { name: "Portfolio", id: "portfolio" },
  { name: "Testimonials", id: "testimonials" },
  { name: "Contact", id: "contact" },
];

const socialLinks = [
  { icon: <FaInstagram size={18} />, url: "https://instagram.com/bhoolku.17", name: "Instagram @bhoolku.17" },
  { icon: <FaYoutube size={18} />, url: "https://youtube.com", name: "YouTube" },
  { icon: <FaLinkedinIn size={18} />, url: "https://linkedin.com", name: "LinkedIn" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (id) => {
    setMobileMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? "py-3 bg-zinc-950/85 backdrop-blur-md border-b border-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex justify-between items-center">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => handleLinkClick("hero")}
            className="flex items-center gap-2 group cursor-pointer"
            aria-label="Patel Mihir Portfolio — Home"
          >
            <span className="font-display text-lg md:text-xl font-extrabold tracking-widest bg-gradient-to-r from-red-500 to-purple-600 bg-clip-text text-transparent group-hover:from-purple-500 group-hover:to-red-500 transition-all duration-500">
              PM / EDIT
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7" role="navigation" aria-label="Primary navigation">
            {navigationLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                onMouseEnter={() => setHoveredLink(link.id)}
                onMouseLeave={() => setHoveredLink(null)}
                className="relative py-1.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                {link.name}
                {hoveredLink === link.id && (
                  <motion.div
                    layoutId="navUnderline"
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-red-500 to-purple-600 rounded-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Socials + CTA */}
          <div className="hidden lg:flex items-center gap-5">
            <div className="flex items-center gap-3.5 text-zinc-400">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-red-500 transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <Button onClick={() => handleLinkClick("contact")} variant="primary" size="sm">
              Hire Me
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex items-center lg:hidden text-white focus:outline-none cursor-pointer z-50"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <HiX size={26} /> : <HiMenuAlt3 size={26} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Full-Screen Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[39] bg-zinc-950 flex flex-col justify-between p-8 pt-24 lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {navigationLinks.map((link, index) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleLinkClick(link.id)}
                  className="text-left font-display text-2xl font-bold text-zinc-300 hover:text-red-500 transition-colors tracking-wide py-3 border-b border-white/5 cursor-pointer"
                >
                  {link.name}
                </motion.button>
              ))}
            </div>

            <div className="flex flex-col gap-6">
              <Button
                onClick={() => handleLinkClick("contact")}
                variant="primary"
                size="lg"
                className="w-full"
              >
                Hire Me
              </Button>
              <div className="flex justify-center items-center gap-8 text-zinc-400">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-red-500 transition-colors"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
