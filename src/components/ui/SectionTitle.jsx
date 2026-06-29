import React from "react";
import { motion } from "framer-motion";

const SectionTitle = ({ title, subtitle, align = "left", className = "" }) => {
  const alignClass = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  return (
    <div className={`flex flex-col mb-12 md:mb-16 ${alignClass[align]} ${className}`}>
      {subtitle && (
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-red-500 font-sans text-xs md:text-sm font-semibold tracking-widest uppercase mb-3"
        >
          // {subtitle}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="font-display text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-4xl"
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0, originX: align === "center" ? 0.5 : 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        className="h-1 w-20 bg-gradient-to-r from-red-600 to-purple-600 mt-6 rounded-full"
      />
    </div>
  );
};

export default SectionTitle;
