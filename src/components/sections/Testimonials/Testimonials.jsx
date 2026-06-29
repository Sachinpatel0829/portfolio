import React from "react";
import { motion } from "framer-motion";
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import SectionTitle from "../../ui/SectionTitle";

import "swiper/css";
import "swiper/css/pagination";

const testimonialsData = [
  {
    quote: "Patel delivers clean, cinematic edits with excellent storytelling. The reels he created for us had incredible engagement — our reach doubled within the first week. Highly recommended.",
    author: "Arjun Patel",
    role: "Content Creator",
    company: "Gujarat",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
    rating: 5,
  },
  {
    quote: "Professional communication and exceptional editing quality. Mihir understood our devotional content vision perfectly and delivered a beautiful, emotionally touching reel that our followers loved.",
    author: "Priya Sharma",
    role: "Devotional Content Creator",
    company: "Instagram Creator",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
    rating: 5,
  },
  {
    quote: "Creative vision and attention to detail make every project stand out. The promotional video Mihir edited for our brand was sharp, professional, and got us real results. Will work with him again!",
    author: "Raj Mehta",
    role: "Business Owner",
    company: "Local Brand, Gujarat",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=200&auto=format&fit=crop",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="relative bg-zinc-950 py-20 md:py-32 overflow-hidden border-t border-white/5"
    >
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        <SectionTitle
          title="Client Reviews"
          subtitle="What People Say"
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{
              clickable: true,
            }}
            className="pb-16"
          >
            {testimonialsData.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="glass-card p-8 md:p-12 rounded-2xl relative border border-white/5 flex flex-col items-center text-center max-w-4xl mx-auto shadow-2xl">
                  <div className="text-red-500/20 mb-6">
                    <FaQuoteLeft size={48} />
                  </div>
                  <div className="flex items-center gap-1 mb-6 text-red-500">
                    {[...Array(item.rating)].map((_, i) => (
                      <FaStar key={i} size={16} />
                    ))}
                  </div>
                  <p className="font-sans text-base md:text-xl text-zinc-300 italic leading-relaxed mb-8 max-w-3xl">
                    "{item.quote}"
                  </p>
                  <div className="flex items-center gap-4 text-left">
                    <img
                      src={item.avatar}
                      alt={item.author}
                      className="w-12 h-12 rounded-full object-cover border border-white/10"
                      loading="lazy"
                    />
                    <div>
                      <h5 className="font-sans text-sm md:text-base font-bold text-white leading-none">
                        {item.author}
                      </h5>
                      <span className="text-zinc-500 text-xs mt-1 block">
                        {item.role} @{" "}
                        <strong className="text-zinc-400 font-medium">{item.company}</strong>
                      </span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
