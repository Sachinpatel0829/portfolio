import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Button = ({
  children,
  to,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  icon,
  iconPosition = "right",
  ...props
}) => {
  const baseStyle = "inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-zinc-950 disabled:opacity-50 disabled:pointer-events-none cursor-pointer tracking-wide";
  
  const variants = {
    primary: "bg-red-600 hover:bg-red-500 text-white shadow-[0_4px_20px_rgba(239,68,68,0.25)] hover:shadow-[0_8px_30px_rgba(239,68,68,0.4)]",
    secondary: "bg-white/10 hover:bg-white/15 text-white border border-white/10 backdrop-blur-md",
    outline: "border-2 border-white/20 hover:border-white text-white bg-transparent",
    ghost: "bg-transparent hover:bg-white/5 text-zinc-300 hover:text-white",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base md:text-lg",
  };

  const buttonContent = (
    <>
      {icon && iconPosition === "left" && <span className="mr-2 flex items-center">{icon}</span>}
      {children}
      {icon && iconPosition === "right" && <span className="ml-2 flex items-center">{icon}</span>}
    </>
  );

  const combinedClassName = `${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="inline-block">
        <Link to={to} className={combinedClassName} {...props}>
          {buttonContent}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="inline-block">
        <a href={href} target="_blank" rel="noopener noreferrer" className={combinedClassName} {...props}>
          {buttonContent}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={combinedClassName}
      {...props}
    >
      {buttonContent}
    </motion.button>
  );
};

export default Button;
