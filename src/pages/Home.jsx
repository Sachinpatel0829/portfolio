import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/layout/Navbar/Navbar";
import Hero from "../components/sections/Hero/Hero";
import About from "../components/sections/About/About";
import Services from "../components/sections/Services/Services";
import Skills from "../components/sections/Skills/Skills";
import FeaturedReels from "../components/sections/FeaturedReels/FeaturedReels";
import Portfolio from "../components/sections/Portfolio/Portfolio";
import Clients from "../components/sections/Clients/Clients";
import Testimonials from "../components/sections/Testimonials/Testimonials";
import Contact from "../components/sections/Contact/Contact";
import Footer from "../components/layout/Footer/Footer";
import Loader from "../components/layout/Loader/Loader";

const Home = () => {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    // Check if we need to scroll to a section from a redirect page
    if (!loading && location.state?.scrollTo) {
      const id = location.state.scrollTo;
      const element = document.getElementById(id);
      if (element) {
        // Wait a brief moment for DOM render layout stabilization
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, [loading, location.state]);

  return (
    <>
      {loading ? (
        <Loader onComplete={() => setLoading(false)} />
      ) : (
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Hero />
            <Clients />
            <About />
            <Services />
            <Skills />
            <FeaturedReels />
            <Portfolio />
            <Testimonials />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </>
  );
};

export default Home;
