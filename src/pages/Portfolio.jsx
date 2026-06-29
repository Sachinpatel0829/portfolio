import React, { useEffect } from "react";
import Navbar from "../components/layout/Navbar/Navbar";
import PortfolioSection from "../components/sections/Portfolio/Portfolio";
import Footer from "../components/layout/Footer/Footer";

const Portfolio = () => {
  // Always scroll to top on route enter
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 pt-20">
      <Navbar />
      <main className="flex-grow">
        <PortfolioSection />
      </main>
      <Footer />
    </div>
  );
};

export default Portfolio;
