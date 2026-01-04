/* eslint-disable no-unused-vars */
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Check, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import bannerImg from "../../assets/image.png";

const slides = [
  {
    title: "Job Board and Freelance Marketplace",
    subtitle: "WordPress Theme",
    
  },
  {
    title: "Build Your Career Platform",
    subtitle: "Like Indeed or Upwork",
  },
  {
    title: "Modern & Powerful Solution",
    subtitle: "For Hiring & Freelancing",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

const Banner = () => {
  return (
    <section className="relative h-[70vh] mt-2">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="relative h-full bg-cover bg-center flex items-center"
              style={{ backgroundImage: `url(${bannerImg})` }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60"></div>

              {/* Content */}
              <div className="relative z-10 container mx-auto px-6 max-w-xl text-white">
                <motion.h1
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  transition={{ duration: 0.6 }}
                  className="text-4xl md:text-5xl font-bold leading-snug mb-4"
                >
                  {slide.title}
                  <br />
                  <span className="font-light">{slide.subtitle}</span>
                </motion.h1>

                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.2 }}
                  className="inline-block bg-yellow-100 text-yellow-700 px-4 py-1 rounded-full mb-4"
                >
                  ⭐ 4.85 out of 5 stars
                </motion.div>

                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.4 }}
                  className="text-gray-200 mb-6"
                >
                  Create professional job boards or freelance marketplaces
                  similar to Indeed, Fiverr, or Upwork.
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.6 }}
                  className="flex gap-4 mb-6"
                >
                  <button className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-full font-semibold transition">
                    Buy Now
                  </button>
                  <button className="border border-green-500 text-green-400 hover:bg-green-500 hover:text-white px-6 py-3 rounded-full transition">
                    Browse Demos
                  </button>
                </motion.div>

                <div className="flex gap-6 text-gray-300">
                  <div className="flex items-center gap-2">
                    <Check size={18} className="text-green-400" />
                    One-Time Payment
                  </div>
                  <div className="flex items-center gap-2">
                    <Check size={18} className="text-green-400" />
                    Lifetime License
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white z-20"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

export default Banner;
