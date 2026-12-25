import React, { useEffect, useState } from "react";
import { ArrowRight, MapPin, Sparkles, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import Footer from "./Footer";
import imgh from "../assets/ho1.webp";
import imgb from "../assets/bu1.webp";
import imgv from "../assets/vi1.webp";

function Projects() {
  const [animationReady, setAnimationReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimationReady(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="bg-[#F7F8F4] text-[#101620]">

      {/* PAGE INTRO */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={animationReady ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden px-5 pb-12 pt-28 md:px-14 md:pb-16 md:pt-40"
      >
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

          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={animationReady ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xs font-medium text-[#6F963F] md:text-sm"
          >
            Selected Projects
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={animationReady ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 max-w-4xl font-serif text-3xl leading-[1.1] tracking-[-1.5px] md:mt-5 md:text-5xl md:leading-[1.05]"
          >
            Solar Solutions In{" "}
            <span className="relative inline-block">
              Real Spaces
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
            A selection of fictional project studies showing how Smart Solar
            Solutions approaches different properties, energy needs, and
            planning requirements.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={animationReady ? { opacity: 1 } : undefined}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-6 flex flex-wrap items-center gap-4 md:mt-8 md:gap-6"
          >
            {["Residential", "Commercial", "Solar + Battery"].map((item) => (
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

      {/* PROJECT 01 — RESIDENTIAL */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="px-5 py-12 md:px-14 md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-10">

            {/* IMAGE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group relative w-full md:w-3/5"
            >
              <div className="relative overflow-hidden rounded-2xl border-2 border-[#101620]/10">

                <div className="absolute left-3 top-3 z-10 flex items-center gap-2 rounded-full border border-white/30 bg-[#020912]/80 px-2.5 py-1.5 backdrop-blur-sm md:left-4 md:top-4 md:px-3">
                  <span className="font-serif text-xs font-bold text-[#8DB65A] md:text-sm">01</span>
                  <span className="h-3 w-px bg-white/30" />
                  <span className="text-[9px] font-bold uppercase tracking-[1.2px] text-white/90 md:text-[10px] md:tracking-[1.5px]">
                    Residential
                  </span>
                </div>

                <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-full border border-[#8DB65A]/40 bg-[#020912]/80 px-2.5 py-1.5 backdrop-blur-sm md:right-4 md:top-4 md:gap-2 md:px-3">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#8DB65A] opacity-75" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-[#8DB65A]" />
                  </span>
                  <span className="text-[9px] font-bold uppercase tracking-[1.2px] text-[#8DB65A] md:text-[10px] md:tracking-[1.5px]">
                    Demo
                  </span>
                </div>

                {/* ✅ h-auto — natural aspect */}
                <img
                  src={imgh}
                  alt="Modern Family Residence with solar panels"
                  width="1000"
                  height="562"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#020912]/40 via-transparent to-transparent" />
              </div>
            </motion.div>

            {/* CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="w-full md:w-2/5"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#6F963F]/40 bg-[#6F963F]/10 px-3 py-1.5">
                <Sparkles size={11} className="text-[#4F7130]" strokeWidth={2.5} aria-hidden="true" />
                <span className="text-[10px] font-bold tracking-[1.8px] text-[#4F7130]">
                  01 — RESIDENTIAL
                </span>
              </div>

              <h2 className="mt-4 font-serif text-2xl leading-[1.1] tracking-[-0.5px] md:text-4xl">
                Modern Family
                <br />
                Residence<span className="text-[#4F7130]">.</span>
              </h2>

              <div className="mt-3 flex items-center gap-2 text-xs text-[#101620]/70 md:text-sm">
                <MapPin size={13} className="text-[#4F7130] md:h-[14px] md:w-[14px]" strokeWidth={2} aria-hidden="true" />
                Bannu, Pakistan
              </div>

              <p className="mt-4 text-sm leading-6 text-[#101620]/85 md:text-base md:leading-7">
                A residential solar planning concept shaped around household
                energy usage, available rooftop space, and everyday
                requirements.
              </p>

              <Link
                to="/projectD"
                className="group mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#101620] px-5 py-2.5 text-xs font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4F7130] hover:shadow-lg hover:shadow-[#4F7130]/30 md:text-sm"
              >
                View Project
                <span className="flex size-5 items-center justify-center rounded-full bg-white/15">
                  <ArrowRight size={11} strokeWidth={3} className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </motion.div>

          </div>

          <div className="mt-10 border-t border-[#101620]/15 md:mt-14" />
        </div>
      </motion.section>

      {/* PROJECT 02 — COMMERCIAL (DARK) */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden bg-[#020912] px-5 py-12 text-[#F7F8F4] md:px-14 md:py-16"
      >
        <div className="pointer-events-none absolute inset-0">
          <motion.div
            animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-[#8DB65A]/12 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -50, 0], y: [0, 50, 0] }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#8DB65A]/12 blur-3xl"
          />
        </div>

        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-16">

            {/* CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="order-2 w-full md:order-1 md:w-2/5"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#8DB65A]/40 bg-[#8DB65A]/10 px-3 py-1.5">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#8DB65A] opacity-75" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-[#8DB65A]" />
                </span>
                <span className="text-[10px] font-bold tracking-[1.8px] text-[#8DB65A]">
                  02 — COMMERCIAL
                </span>
              </div>

              <h2 className="mt-4 font-serif text-2xl leading-[1.1] tracking-[-0.5px] md:text-4xl">
                Business Energy
                <br />
                Center<span className="text-[#8DB65A]">.</span>
              </h2>

              <div className="mt-3 flex items-center gap-2 text-xs text-white/70 md:text-sm">
                <MapPin size={13} className="text-[#8DB65A] md:h-[14px] md:w-[14px]" strokeWidth={2} aria-hidden="true" />
                Islamabad, Pakistan
              </div>

              <p className="mt-4 text-sm leading-6 text-white/70 md:text-base md:leading-7">
                A commercial solar planning concept focused on daytime
                electricity usage, operational requirements, and scalable
                energy planning.
              </p>

              <Link
                to="/energy"
                className="group mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#8DB65A] px-5 py-2.5 text-xs font-bold text-[#020912] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#9FC96A] hover:shadow-lg hover:shadow-[#8DB65A]/30 md:text-sm"
              >
                View Project
                <span className="flex size-5 items-center justify-center rounded-full bg-[#020912]/15">
                  <ArrowRight size={11} strokeWidth={3} className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </motion.div>

            {/* IMAGE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group relative order-1 w-full md:order-2 md:w-3/5"
            >
              <div className="relative overflow-hidden rounded-2xl border-2 border-white/15">

                <div className="absolute left-3 top-3 z-10 flex items-center gap-2 rounded-full border border-white/30 bg-[#020912]/80 px-2.5 py-1.5 backdrop-blur-sm md:left-4 md:top-4 md:px-3">
                  <span className="font-serif text-xs font-bold text-[#8DB65A] md:text-sm">02</span>
                  <span className="h-3 w-px bg-white/30" />
                  <span className="text-[9px] font-bold uppercase tracking-[1.2px] text-white/90 md:text-[10px] md:tracking-[1.5px]">
                    Commercial
                  </span>
                </div>

                <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-full border border-[#8DB65A]/40 bg-[#020912]/80 px-2.5 py-1.5 backdrop-blur-sm md:right-4 md:top-4 md:gap-2 md:px-3">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#8DB65A] opacity-75" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-[#8DB65A]" />
                  </span>
                  <span className="text-[9px] font-bold uppercase tracking-[1.2px] text-[#8DB65A] md:text-[10px] md:tracking-[1.5px]">
                    Demo
                  </span>
                </div>

                {/* ✅ h-auto */}
                <img
                  src={imgb}
                  alt="Business Energy Center with commercial solar panels"
                  width="1000"
                  height="562"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#020912]/40 via-transparent to-transparent" />
              </div>
            </motion.div>

          </div>

          <div className="mt-10 border-t border-white/15 md:mt-16" />
        </div>
      </motion.section>

      {/* PROJECT 03 — RESIDENTIAL */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="px-5 py-12 md:px-14 md:py-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-10">

            {/* IMAGE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group relative w-full md:w-3/5"
            >
              <div className="relative overflow-hidden rounded-2xl border-2 border-[#101620]/10">

                <div className="absolute left-3 top-3 z-10 flex items-center gap-2 rounded-full border border-white/30 bg-[#020912]/80 px-2.5 py-1.5 backdrop-blur-sm md:left-4 md:top-4 md:px-3">
                  <span className="font-serif text-xs font-bold text-[#8DB65A] md:text-sm">03</span>
                  <span className="h-3 w-px bg-white/30" />
                  <span className="text-[9px] font-bold uppercase tracking-[1.2px] text-white/90 md:text-[10px] md:tracking-[1.5px]">
                    Residential
                  </span>
                </div>

                <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-full border border-[#8DB65A]/40 bg-[#020912]/80 px-2.5 py-1.5 backdrop-blur-sm md:right-4 md:top-4 md:gap-2 md:px-3">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#8DB65A] opacity-75" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-[#8DB65A]" />
                  </span>
                  <span className="text-[9px] font-bold uppercase tracking-[1.2px] text-[#8DB65A] md:text-[10px] md:tracking-[1.5px]">
                    Demo
                  </span>
                </div>

                {/* ✅ h-auto */}
                <img
                  src={imgv}
                  alt="Contemporary Villa with solar panels"
                  width="1000"
                  height="562"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#020912]/40 via-transparent to-transparent" />
              </div>
            </motion.div>

            {/* CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="w-full md:w-2/5"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#6F963F]/40 bg-[#6F963F]/10 px-3 py-1.5">
                <Sparkles size={11} className="text-[#4F7130]" strokeWidth={2.5} aria-hidden="true" />
                <span className="text-[10px] font-bold tracking-[1.8px] text-[#4F7130]">
                  03 — RESIDENTIAL
                </span>
              </div>

              <h2 className="mt-4 font-serif text-2xl leading-[1.1] tracking-[-0.5px] md:text-4xl">
                Contemporary
                <br />
                Villa<span className="text-[#4F7130]">.</span>
              </h2>

              <div className="mt-3 flex items-center gap-2 text-xs text-[#101620]/70 md:text-sm">
                <MapPin size={13} className="text-[#4F7130] md:h-[14px] md:w-[14px]" strokeWidth={2} aria-hidden="true" />
                Lahore, Pakistan
              </div>

              <p className="mt-4 text-sm leading-6 text-[#101620]/85 md:text-base md:leading-7">
                A residential solar concept designed around a modern villa,
                rooftop availability, household consumption, and backup
                considerations.
              </p>

              <Link
                to="/villa"
                className="group mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#101620] px-5 py-2.5 text-xs font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4F7130] hover:shadow-lg hover:shadow-[#4F7130]/30 md:text-sm"
              >
                View Project
                <span className="flex size-5 items-center justify-center rounded-full bg-white/15">
                  <ArrowRight size={11} strokeWidth={3} className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </motion.div>

          </div>
        </div>
      </motion.section>

      {/* CLOSING */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden border-t border-[#101620]/10 bg-[#F1F2EC] px-5 py-16 text-center md:px-14 md:py-24"
      >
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

          <motion.p
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-medium text-[#6F963F] md:text-sm"
          >
            Explore The Work
          </motion.p>

          <h2 className="mt-4 font-serif text-2xl leading-[1.15] tracking-[-0.5px] md:mt-5 md:text-4xl md:leading-tight">
            Every Property Has
            <br />
            A Different Story
            <span className="text-[#6F963F]">.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-[#101620]/70 md:mt-6 md:text-lg md:leading-7">
            Explore individual project studies to see the challenges,
            planning approach, and estimated outcomes behind each concept.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:mt-8 md:gap-6">
            {["Understand", "Estimate", "Compare", "Decide"].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span className="flex size-4 items-center justify-center rounded-full bg-[#8DB65A]/20 text-[#6F963F] md:size-5">
                  <Check size={10} strokeWidth={3} className="md:h-[11px] md:w-[11px]" aria-hidden="true" />
                </span>
                <p className="text-[10px] font-bold tracking-[1.2px] text-[#101620]/65 uppercase md:text-xs md:tracking-[1.5px]">
                  {item}
                </p>
              </div>
            ))}
          </div>

          <Link
            to="/projectD"
            className="group mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#101620] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#101620]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4F7130] hover:shadow-xl hover:shadow-[#4F7130]/30 md:mt-10 md:px-7"
          >
            Explore Project Details
            <span className="flex size-5 items-center justify-center rounded-full bg-white/15 md:size-6">
              <ArrowRight size={12} strokeWidth={3} className="transition-transform duration-300 group-hover:translate-x-0.5 md:h-[13px] md:w-[13px]" aria-hidden="true" />
            </span>
          </Link>

        </div>
      </motion.section>

      <Footer />
    </main>
  );
}

export default Projects;