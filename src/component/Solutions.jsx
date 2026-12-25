import React, { useEffect, useState } from "react";
import { ArrowRight, Sparkles, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

import residential from "../assets/resi.jpg";
import commercial from "../assets/com.jpg";
import battery from "../assets/bat.jpg";
import maintenance from "../assets/mint.jpg";
import Footer from "./Footer";

// =========================================================
// SOLUTIONS DATA
// =========================================================

const SOLUTIONS = [
  {
    n: "01",
    image: residential,
    title: "Residential Solar",
    alt: "Residential solar installation",
    dark: false,
    reverse: false,
    description:
      "Solar planning for homes designed around everyday electricity usage, available rooftop space, and household energy goals.",
    points: ["Household energy planning", "Rooftop-focused planning", "Estimated system sizing"],
    tag: "For Homes",
  },
  {
    n: "02",
    image: commercial,
    title: "Commercial Solar",
    alt: "Commercial solar installation",
    dark: true,
    reverse: true,
    description:
      "Solar solutions for businesses focused on daytime energy consumption, operational efficiency, and long-term energy planning.",
    points: ["Daytime energy usage", "Business-focused planning", "Scalable solar options"],
    tag: "For Business",
  },
  {
    n: "03",
    image: battery,
    title: "Solar + Battery",
    alt: "Solar battery storage",
    dark: false,
    reverse: false,
    description:
      "Solar combined with battery storage for users who want greater energy flexibility and backup capability.",
    points: ["Backup requirements", "Energy flexibility", "Battery planning"],
    tag: "Backup Ready",
  },
  {
    n: "04",
    image: maintenance,
    title: "Solar Maintenance",
    alt: "Solar panel maintenance",
    dark: true,
    reverse: true,
    description:
      "Ongoing solar system care focused on performance, reliability, and long-term system health.",
    points: ["System performance", "Routine care", "Long-term reliability"],
    tag: "Ongoing Care",
  },
];

function Solutions() {
  const [animationReady, setAnimationReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimationReady(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-[#F7F8F4] text-[#101620]">

      {/* =====================================================
          PAGE INTRO
      ===================================================== */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={animationReady ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden px-5 pb-12 pt-28 md:px-14 md:pb-16 md:pt-40"
      >
        {/* Background orbs */}
        <div className="pointer-events-none absolute inset-0">
          <motion.div
            animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-[#8DB65A]/12 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -50, 0], y: [0, 50, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#8DB65A]/12 blur-3xl"
          />
        </div>

        <div className="relative mx-auto max-w-7xl">

          {/* Label */}
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={animationReady ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xs font-medium text-[#6F963F] md:text-sm"
          >
            Our Solutions
          </motion.p>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={animationReady ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 max-w-4xl font-serif text-3xl leading-[1.1] tracking-[-1.5px] md:mt-5 md:text-5xl md:leading-[1.05]"
          >
            Solar Designed Around{" "}
            <span className="relative inline-block">
              Your Energy Needs
              <motion.span
                initial={{ scaleX: 0 }}
                animate={animationReady ? { scaleX: 1 } : undefined}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="absolute -bottom-1 left-0 h-1 w-full origin-left bg-[#8DB65A]/40 md:h-1.5"
              />
            </span>
            <span className="text-[#6F963F]">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={animationReady ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-5 max-w-2xl text-sm leading-6 text-[#101620]/75 md:mt-7 md:text-lg md:leading-8"
          >
            From residential rooftops to growing businesses, Smart Solar
            Solutions explores solar options around your property, energy
            usage, and goals.
          </motion.p>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={animationReady ? { opacity: 1 } : undefined}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-6 flex flex-wrap items-center gap-4 md:mt-8 md:gap-6"
          >
            {["Residential", "Commercial", "Battery", "Maintenance"].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span className="flex size-4 items-center justify-center rounded-full bg-[#8DB65A]/20 text-[#6F963F] md:size-5">
                  <Check size={10} strokeWidth={3} className="md:h-[11px] md:w-[11px]" aria-hidden="true" />
                </span>
                <p className="text-[10px] font-bold tracking-[1.2px] text-[#101620]/65 uppercase md:text-xs md:tracking-[1.5px]">
                  {item}
                </p>
              </div>
            ))}
          </motion.div>

        </div>
      </motion.section>

      {/* =====================================================
          SOLUTIONS — LOOP
      ===================================================== */}
      {SOLUTIONS.map((solution) => (
        <motion.section
          key={solution.n}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className={`relative overflow-hidden px-5 py-12 md:px-14 md:py-20 ${
            solution.dark
              ? "bg-[#020912] text-[#F7F8F4]"
              : "bg-[#F7F8F4] text-[#101620]"
          }`}
        >
          {/* Background orbs for dark sections */}
          {solution.dark && (
            <div className="pointer-events-none absolute inset-0">
              <motion.div
                animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#8DB65A]/12 blur-3xl"
              />
              <motion.div
                animate={{ x: [0, -50, 0], y: [0, 50, 0] }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#8DB65A]/12 blur-3xl"
              />
            </div>
          )}

          <div className="relative mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:gap-16">

            {/* IMAGE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative w-full md:w-1/2 ${
                solution.reverse ? "md:order-2" : "md:order-1"
              }`}
            >
              <div
                className={`relative overflow-hidden rounded-2xl border-2 ${
                  solution.dark ? "border-white/15" : "border-[#101620]/10"
                }`}
              >
                {/* Number badge */}
                <div className="absolute left-3 top-3 z-10 flex items-center gap-2 rounded-full border border-white/30 bg-[#020912]/80 px-2.5 py-1.5 backdrop-blur-sm md:left-4 md:top-4 md:px-3">
                  <span className="font-serif text-xs font-bold text-[#8DB65A] md:text-sm">
                    {solution.n}
                  </span>
                  <span className="h-3 w-px bg-white/30" />
                  <span className="text-[9px] font-bold uppercase tracking-[1.2px] text-white/90 md:text-[10px] md:tracking-[1.5px]">
                    Solution
                  </span>
                </div>

                {/* Tag badge */}
                <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-full border border-[#8DB65A]/40 bg-[#020912]/80 px-2.5 py-1.5 backdrop-blur-sm md:right-4 md:top-4 md:gap-2 md:px-3">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#8DB65A] opacity-75" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-[#8DB65A]" />
                  </span>
                  <span className="text-[9px] font-bold uppercase tracking-[1.2px] text-[#8DB65A] md:text-[10px] md:tracking-[1.5px]">
                    {solution.tag}
                  </span>
                </div>

                <img
                  src={solution.image}
                  alt={solution.alt}
                  width="800"
                  height="600"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Gradient overlay */}
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#020912]/40 via-transparent to-transparent" />
              </div>
            </motion.div>

            {/* CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: solution.reverse ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className={`w-full md:w-1/2 md:max-w-xl ${
                solution.reverse ? "md:order-1" : "md:order-2"
              }`}
            >
              {/* Badge */}
              <div
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 ${
                  solution.dark
                    ? "border-[#8DB65A]/40 bg-[#8DB65A]/10"
                    : "border-[#6F963F]/40 bg-[#6F963F]/10"
                }`}
              >
                <Sparkles
                  size={11}
                  className={solution.dark ? "text-[#8DB65A]" : "text-[#4F7130]"}
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                <span
                  className={`text-[10px] font-bold tracking-[1.8px] ${
                    solution.dark ? "text-[#8DB65A]" : "text-[#4F7130]"
                  }`}
                >
                  SOLUTION {solution.n}
                </span>
              </div>

              <h2
                className={`mt-4 font-serif text-2xl leading-[1.1] tracking-[-0.5px] md:text-4xl md:leading-tight ${
                  solution.dark ? "text-white" : "text-[#101620]"
                }`}
              >
                {solution.title}
                <span className={solution.dark ? "text-[#8DB65A]" : "text-[#4F7130]"}>
                  .
                </span>
              </h2>

              <p
                className={`mt-4 text-sm leading-6 md:mt-5 md:text-base md:leading-7 ${
                  solution.dark ? "text-white/75" : "text-[#101620]/85"
                }`}
              >
                {solution.description}
              </p>

              {/* Points */}
              <div className="mt-5 space-y-2.5 md:mt-6 md:space-y-3">
                {solution.points.map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <span
                      className={`flex size-4 items-center justify-center rounded-full md:size-5 ${
                        solution.dark
                          ? "bg-[#8DB65A]/20 text-[#8DB65A]"
                          : "bg-[#6F963F]/15 text-[#4F7130]"
                      }`}
                    >
                      <Check size={10} strokeWidth={3} className="md:h-[11px] md:w-[11px]" aria-hidden="true" />
                    </span>
                    <p
                      className={`text-xs font-medium md:text-sm ${
                        solution.dark ? "text-white/85" : "text-[#101620]/85"
                      }`}
                    >
                      {point}
                    </p>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <Link
                to="/plan"
                className={`group mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold shadow-md transition-all duration-300 hover:-translate-y-0.5 md:mt-7 md:text-sm ${
                  solution.dark
                    ? "bg-[#8DB65A] text-[#020912] shadow-[#8DB65A]/20 hover:bg-[#9FC96A] hover:shadow-lg hover:shadow-[#8DB65A]/30"
                    : "bg-[#101620] text-white shadow-[#101620]/20 hover:bg-[#4F7130] hover:shadow-lg hover:shadow-[#6F963F]/30"
                }`}
              >
                Explore This Solution
                <span
                  className={`flex size-5 items-center justify-center rounded-full ${
                    solution.dark ? "bg-[#020912]/15" : "bg-white/15"
                  }`}
                >
                  <ArrowRight
                    size={11}
                    strokeWidth={3}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </motion.div>

          </div>
        </motion.section>
      ))}

      {/* =====================================================
          CTA
      ===================================================== */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden bg-[#071225] px-5 py-16 text-center text-[#F7F8F4] md:px-14 md:py-24"
      >
        {/* Background orbs */}
        <div className="pointer-events-none absolute inset-0">
          <motion.div
            animate={{ x: [0, 60, 0], y: [0, -30, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#8DB65A]/12 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -50, 0], y: [0, 40, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#8DB65A]/12 blur-3xl"
          />
        </div>

        <div className="relative mx-auto max-w-3xl">

          {/* Label */}
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-medium text-[#8DB65A] md:text-sm"
          >
            Not Sure What Fits?
          </motion.p>

          <h2 className="mt-4 font-serif text-2xl leading-[1.15] tracking-[-0.5px] md:mt-5 md:text-4xl md:leading-tight">
            Start With Your
            <br />
            Property
            <span className="text-[#8DB65A]">.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-white/70 md:mt-6 md:text-lg md:leading-7">
            Explore an estimated solar plan based on your property, energy
            usage, and energy goals.
          </p>

          {/* Trust indicators */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:mt-8 md:gap-6">
            {["Understand", "Estimate", "Compare", "Decide"].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span className="flex size-4 items-center justify-center rounded-full bg-[#8DB65A]/20 text-[#8DB65A] md:size-5">
                  <Check size={10} strokeWidth={3} className="md:h-[11px] md:w-[11px]" aria-hidden="true" />
                </span>
                <p className="text-[10px] font-bold tracking-[1.2px] text-white/75 uppercase md:text-xs md:tracking-[1.5px]">
                  {item}
                </p>
              </div>
            ))}
          </div>

          <Link
            to="/plan"
            className="group mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#8DB65A] px-6 py-3.5 text-sm font-bold text-[#020912] shadow-lg shadow-[#8DB65A]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#9FC96A] hover:shadow-xl hover:shadow-[#8DB65A]/40 md:mt-10 md:px-7 md:py-3.5"
          >
            Start Solar Planning
            <span className="flex size-5 items-center justify-center rounded-full bg-[#020912]/15 md:size-6">
              <ArrowRight
                size={12}
                strokeWidth={3}
                className="transition-transform duration-300 group-hover:translate-x-0.5 md:h-[13px] md:w-[13px]"
                aria-hidden="true"
              />
            </span>
          </Link>

        </div>
      </motion.section>

      <Footer />
    </div>
  );
}

export default Solutions;