import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaWhatsapp, FaInstagram, FaYoutube, FaLinkedinIn,
  FaEnvelope, FaPaperPlane, FaCheckCircle, FaMapMarkerAlt
} from "react-icons/fa";
import SectionTitle from "../../ui/SectionTitle";
import Button from "../../ui/Button";

const socialButtons = [
  {
    icon: <FaWhatsapp size={20} />,
    url: "https://wa.me/91XXXXXXXXXX",
    name: "WhatsApp",
    label: "WhatsApp",
    color: "hover:bg-green-600 hover:text-white hover:border-green-600",
  },
  {
    icon: <FaInstagram size={20} />,
    url: "https://instagram.com/bhoolku.17",
    name: "Instagram",
    label: "@bhoolku.17",
    color: "hover:bg-pink-600 hover:text-white hover:border-pink-600",
  },
  {
    icon: <FaEnvelope size={20} />,
    url: "mailto:your-email@example.com",
    name: "Email",
    label: "Send Email",
    color: "hover:bg-red-600 hover:text-white hover:border-red-600",
  },
  {
    icon: <FaYoutube size={20} />,
    url: "https://youtube.com",
    name: "YouTube",
    label: "YouTube",
    color: "hover:bg-red-700 hover:text-white hover:border-red-700",
  },
  {
    icon: <FaLinkedinIn size={20} />,
    url: "https://linkedin.com",
    name: "LinkedIn",
    label: "LinkedIn",
    color: "hover:bg-blue-600 hover:text-white hover:border-blue-600",
  },
];

const projectTypes = [
  "Instagram Reels Editing",
  "Devotional Video Editing",
  "YouTube Video Editing",
  "Promotional Video",
  "Music Visual / Lyric Video",
  "Event / Wedding Highlight",
  "Color Grading Only",
  "Motion Graphics",
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", projectType: "", message: "" });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required.";
    else if (formData.name.length < 2) tempErrors.name = "Name must be at least 2 characters.";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) tempErrors.email = "Email is required.";
    else if (!emailRegex.test(formData.email)) tempErrors.email = "Please enter a valid email address.";
    if (!formData.projectType) tempErrors.projectType = "Please select a project type.";
    if (!formData.message.trim()) tempErrors.message = "Message is required.";
    else if (formData.message.length < 10) tempErrors.message = "Message must be at least 10 characters.";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setIsSubmitted(true);
        setFormData({ name: "", email: "", projectType: "", message: "" });
      }, 1500);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-zinc-950 py-20 md:py-32 overflow-hidden border-t border-white/5"
    >
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-red-600/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <SectionTitle title="Let's Create Together" subtitle="Get In Touch" align="left" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Info Column */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h3 className="text-white text-2xl font-bold font-sans">
                Ready to elevate your video content?
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                I'm available for freelance projects globally. Whether you need devotional reels, brand promotions, 
                YouTube edits, or event highlights — let's discuss your vision and bring it to life.
              </p>
            </div>

            {/* Contact Details */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-zinc-300">
                <FaMapMarkerAlt className="text-red-500 shrink-0" size={14} />
                <span className="text-sm">Gujarat, India (Available Remotely Worldwide)</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-300">
                <FaInstagram className="text-pink-500 shrink-0" size={14} />
                <a
                  href="https://instagram.com/bhoolku.17"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-pink-400 transition-colors"
                >
                  @bhoolku.17
                </a>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              {socialButtons.map((btn, index) => (
                <motion.a
                  key={index}
                  href={btn.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/10 text-zinc-300 transition-all ${btn.color} cursor-pointer text-sm font-medium`}
                  title={btn.name}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {btn.icon}
                  <span className="hidden sm:inline">{btn.label}</span>
                </motion.a>
              ))}
            </div>

            {/* Map — Gujarat, India */}
            <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-white/10 shadow-2xl">
              <iframe
                title="Gujarat, India — Patel Mihir Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.9017!2d72.5713621!3d23.0225458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848aba5bd449%3A0x4fcedd11614f6516!2sAhmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  filter: "invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)",
                }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 relative">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  onSubmit={handleSubmit}
                  className="glass-card p-8 md:p-10 rounded-2xl border border-white/5 flex flex-col gap-5 relative"
                  noValidate
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Arjun Patel"
                        className={`w-full px-4 py-3 rounded-lg bg-white/5 border text-white text-sm focus:outline-none focus:ring-1 focus:ring-red-500 transition-colors ${errors.name ? "border-red-500" : "border-white/10 focus:border-red-500"}`}
                      />
                      {errors.name && <span className="text-red-500 text-xs">{errors.name}</span>}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. you@example.com"
                        className={`w-full px-4 py-3 rounded-lg bg-white/5 border text-white text-sm focus:outline-none focus:ring-1 focus:ring-red-500 transition-colors ${errors.email ? "border-red-500" : "border-white/10 focus:border-red-500"}`}
                      />
                      {errors.email && <span className="text-red-500 text-xs">{errors.email}</span>}
                    </div>
                  </div>

                  {/* Project Type */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="projectType" className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">
                      Project Type
                    </label>
                    <select
                      id="projectType"
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className={`w-full px-4 py-3 rounded-lg bg-[#0e0e11] border text-zinc-300 text-sm focus:outline-none focus:ring-1 focus:ring-red-500 transition-colors ${errors.projectType ? "border-red-500" : "border-white/10 focus:border-red-500"}`}
                    >
                      <option value="" disabled>Select the type of project...</option>
                      {projectTypes.map((type, idx) => (
                        <option key={idx} value={type} className="bg-zinc-950 text-white">
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && <span className="text-red-500 text-xs">{errors.projectType}</span>}
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">
                      Your Message / Project Brief
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your project — what kind of video, your vision, deadline, and any reference styles you love..."
                      className={`w-full px-4 py-3 rounded-lg bg-white/5 border text-white text-sm focus:outline-none focus:ring-1 focus:ring-red-500 transition-colors resize-none ${errors.message ? "border-red-500" : "border-white/10 focus:border-red-500"}`}
                    />
                    {errors.message && <span className="text-red-500 text-xs">{errors.message}</span>}
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isLoading}
                    icon={isLoading ? null : <FaPaperPlane size={12} />}
                    iconPosition="right"
                    className="w-full mt-2"
                  >
                    {isLoading ? "Sending..." : "Send Message"}
                  </Button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass-card p-12 rounded-2xl border border-green-500/20 flex flex-col items-center justify-center text-center gap-6 min-h-[450px]"
                >
                  <FaCheckCircle className="text-green-500" size={64} />
                  <div className="flex flex-col gap-2 max-w-sm">
                    <h4 className="text-white text-2xl font-bold font-sans">Message Sent!</h4>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      Thank you for reaching out! I've received your message and will reply within 24 hours. Looking forward to creating something amazing together!
                    </p>
                  </div>
                  <Button onClick={() => setIsSubmitted(false)} variant="secondary" size="md">
                    Send Another Message
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
