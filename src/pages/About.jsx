import React, { useEffect } from "react";
import Navbar from "../components/layout/Navbar/Navbar";
import AboutSection from "../components/sections/About/About";
import SkillsSection from "../components/sections/Skills/Skills";
import Footer from "../components/layout/Footer/Footer";

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 pt-20">
      <Navbar />
      <main className="flex-grow">
        <AboutSection />
        <SkillsSection />
      </main>
      <Footer />
    </div>
  );
};

export default About;
