import React, { useEffect } from "react";
import Navbar from "../components/layout/Navbar/Navbar";
import ContactSection from "../components/sections/Contact/Contact";
import Footer from "../components/layout/Footer/Footer";

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 pt-20">
      <Navbar />
      <main className="flex-grow">
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
