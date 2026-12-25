import React, { useState, useEffect } from "react";
import hero from "../assets/hi2.webp";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    {
      titleLine1: "Solar, Built",
      titleLine2: "For You.",
      subtitle: "SMART ENERGY. BUILT FOR YOU.",
      description:
        "Plan smarter with a personalized solar experience built around your property, energy usage, and needs.",
    },
    {
      titleLine1: "Clean Energy,",
      titleLine2: "Smart Future.",
      subtitle: "POWER YOUR HOME WITH SUN.",
      description:
        "Explore sustainable solar solutions designed for modern homes and businesses.",
    },
    {
      titleLine1: "Save More,",
      titleLine2: "Live Better.",
      subtitle: "ENERGY INDEPENDENCE STARTS HERE.",
      description:
        "Reduce your electricity bills with a solar system tailored to your energy needs.",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const goToSlide = (index) => setCurrentIndex(index);
  const prevSlide = () =>
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () =>
    setCurrentIndex((prev) => (prev + 1) % slides.length);

  const currentSlide = slides[currentIndex];

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#071225] md:min-h-screen">

      {/* =====================================================
          BACKGROUND IMAGE (Using CSS Background)
      ===================================================== */}
      <div 
        className="absolute inset-0 bg-cover bg-right md:bg-center"
        style={{ backgroundImage: `url(${hero})` }}
        role="img"
        aria-label="Modern solar home with rooftop solar panels"
      />

      {/* Overlays (Darkens the left side for text, fades to right) */}
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071225] via-[#071225]/70 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#071225]/80 to-transparent" />

      {/* Background orbs */}
      <motion.div
        animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-[#8DB65A]/8 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -50, 0], y: [0, 50, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-[#8DB65A]/8 blur-3xl"
      />

      {/* =====================================================
          SLIDE COUNTER
      ===================================================== */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="absolute right-6 top-24 z-20 hidden md:flex md:right-10 md:top-28"
      >
        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur-md">
          <span className="font-serif text-sm font-bold text-[#8DB65A]">
            {String(currentIndex + 1).padStart(2, "0")}
          </span>
          <span className="text-xs text-white/40">/</span>
          <span className="font-serif text-sm font-bold text-white/50">
            {String(slides.length).padStart(2, "0")}
          </span>
        </div>
      </motion.div>

      {/* =====================================================
          NAVIGATION ARROWS
      ===================================================== */}
      <button
        onClick={prevSlide}
        className="group absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur-md transition-all duration-300 hover:border-[#8DB65A]/60 hover:bg-[#8DB65A]/20 md:left-6 md:flex"
        aria-label="Previous slide"
      >
        <ChevronLeft
          size={20}
          strokeWidth={2.5}
          className="transition-transform duration-300 group-hover:-translate-x-0.5"
          aria-hidden="true"
        />
      </button>

      <button
        onClick={nextSlide}
        className="group absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur-md transition-all duration-300 hover:border-[#8DB65A]/60 hover:bg-[#8DB65A]/20 md:right-6 md:flex"
        aria-label="Next slide"
      >
        <ChevronRight
          size={20}
          strokeWidth={2.5}
          className="transition-transform duration-300 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </button>

      {/* =====================================================
          PROGRESS DOTS
      ===================================================== */}
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center md:bottom-8">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className="group flex h-11 w-11 items-center justify-center"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={currentIndex === index ? "true" : "false"}
          >
            <span
              className={`block h-2 overflow-hidden rounded-full transition-all duration-500 ${
                currentIndex === index
                  ? "w-12 bg-white/20"
                  : "w-2 bg-white/30 group-hover:bg-white/60"
              }`}
            >
              {currentIndex === index && (
                <motion.span
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 5, ease: "linear" }}
                  className="block h-full rounded-full bg-[#8DB65A]"
                />
              )}
            </span>
          </button>
        ))}
      </div>

      {/* =====================================================
          CONTENT
      ===================================================== */}
      <div className="relative z-10 flex min-h-[100svh] items-center px-5 pt-24 md:min-h-screen md:px-20 md:pt-16">
        <div className="max-w-3xl">

          {/* Subtitle */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`subtitle-${currentIndex}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3"
            >
              <span className="flex size-1.5 rounded-full bg-[#8DB65A]" />
              <p className="text-[10px] font-bold tracking-[2px] text-[#8DB65A] md:text-sm md:tracking-[3px]">
                {currentSlide.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Main Heading */}
          <AnimatePresence mode="wait">
            <motion.h1
              key={`title-${currentIndex}`}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-serif text-4xl leading-[1.05] tracking-[-1.5px] text-white md:text-6xl md:tracking-[-2px]"
            >
              {currentSlide.titleLine1}
              <br />
              <span className="text-[#8DB65A]">{currentSlide.titleLine2}</span>
            </motion.h1>
          </AnimatePresence>

          {/* Divider */}
          <motion.div
            key={`divider-${currentIndex}`}
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-6 h-px w-20 origin-left bg-linear-to-r from-[#8DB65A] to-transparent"
          />

          {/* Description */}
          <AnimatePresence mode="wait">
            <motion.p
              key={`desc-${currentIndex}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-sm leading-6 text-white/75 md:text-lg md:leading-8"
            >
              {currentSlide.description}
            </motion.p>
          </AnimatePresence>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center md:mt-12 md:gap-4"
          >
            <Link
              to="/plan"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#8DB65A] px-7 py-4 text-sm font-bold text-[#020912] shadow-lg shadow-[#8DB65A]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#9FC96A] hover:shadow-xl hover:shadow-[#8DB65A]/40"
            >
              Plan My Solar
              <span className="flex size-6 items-center justify-center rounded-full bg-[#020912]/15">
                <ArrowRight
                  size={13}
                  strokeWidth={3}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>

            <Link
              to="/solutions"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-white/20 bg-white/5 px-7 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8DB65A]/60 hover:bg-[#8DB65A]/10 hover:text-[#8DB65A]"
            >
              Explore Solutions
              <ArrowRight
                size={15}
                strokeWidth={2.5}
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1 }}
            className="mt-10 hidden items-center gap-6 md:flex"
          >
            {["Personalized Planning", "Clear Guidance", "Smarter Decisions"].map(
              (item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="flex size-1 rounded-full bg-[#8DB65A]" />
                  <p className="text-[10px] font-bold tracking-[1.5px] text-white/50 uppercase">
                    {item}
                  </p>
                </div>
              )
            )}
          </motion.div>

        </div>
      </div>

    </section>
  );
}

export default Hero;