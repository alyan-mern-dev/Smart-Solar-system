import React from "react";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Sparkles,
  Check,
  Info,
  Home,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import Nave from "./Nave";
import Footer from "./Footer";
import imgv from "./../assets/vi1.webp";
import imgd from "./../assets/p14.jpg";

// =========================================================
// ANIMATION VARIANTS
// =========================================================

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

// =========================================================
// AI BADGE COMPONENT
// =========================================================

function AIBadge({ icon: Icon = Sparkles, children, dark = false }) {
  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 backdrop-blur-sm md:gap-2 md:px-3.5 ${
        dark
          ? "border-[#8DB65A]/40 bg-[#8DB65A]/10"
          : "border-[#6F963F]/40 bg-[#6F963F]/10"
      }`}
    >
      <Icon
        size={10}
        className={dark ? "text-[#8DB65A]" : "text-[#4F7130]"}
        strokeWidth={2.5}
        aria-hidden="true"
      />
      <span
        className={`text-[10px] font-bold tracking-[1.5px] md:tracking-[1.8px] ${
          dark ? "text-[#8DB65A]" : "text-[#4F7130]"
        }`}
      >
        {children}
      </span>
    </div>
  );
}

function Villa() {
  return (
    <main className="bg-[#F7F8F4] text-[#101620]">

      <Nave lightPage={true} />

      {/* =====================================================
          HERO
      ===================================================== */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden px-5 pb-12 pt-28 md:px-14 md:pb-16 md:pt-36"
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
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 text-[10px] font-bold tracking-[1.2px] text-[#4F7130] transition hover:text-[#3A5620] md:text-xs md:tracking-[1.5px]"
          >
            <ArrowLeft
              size={13}
              strokeWidth={3}
              className="transition-transform group-hover:-translate-x-0.5 md:h-[14px] md:w-[14px]"
              aria-hidden="true"
            />
            Back to Projects
          </Link>

          <div className="mt-6 max-w-4xl md:mt-8">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <AIBadge icon={Sparkles}>03 — RESIDENTIAL</AIBadge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-serif text-3xl leading-[1.05] tracking-[-1.5px] md:mt-6 md:text-6xl md:leading-[1.02] md:tracking-[-2px]"
            >
              Contemporary
              <br />
              <span className="text-[#4F7130]">Villa.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-4 flex items-center gap-2 text-xs font-medium text-[#101620]/70 md:mt-5 md:text-sm"
            >
              <MapPin size={13} className="text-[#4F7130] md:h-[14px] md:w-[14px]" strokeWidth={2} aria-hidden="true" />
              Lahore, Pakistan
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-5 max-w-2xl text-sm leading-6 text-[#101620]/75 md:mt-6 md:text-lg md:leading-7"
            >
              A residential solar planning concept designed around a
              contemporary villa, balancing household energy requirements,
              rooftop potential, and long-term energy goals.
            </motion.p>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-6 flex flex-wrap items-center gap-4 md:mt-8 md:gap-6"
            >
              {["Residential Solar", "Solar Planning", "Rooftop Concept"].map(
                (item) => (
                  <div key={item} className="flex items-center gap-2">
                    <span className="flex size-4 items-center justify-center rounded-full bg-[#8DB65A]/20 text-[#4F7130] md:size-5">
                      <Check size={10} strokeWidth={3} className="md:h-[11px] md:w-[11px]" aria-hidden="true" />
                    </span>
                    <p className="text-[10px] font-bold uppercase tracking-[1.2px] text-[#101620]/65 md:text-xs md:tracking-[1.5px]">
                      {item}
                    </p>
                  </div>
                )
              )}
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* =====================================================
          MAIN IMAGE
      ===================================================== */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="px-5 pb-16 md:px-14 md:pb-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="group relative overflow-hidden rounded-2xl border-2 border-[#101620]/10 md:rounded-3xl">
            {/* Number badge */}
            <div className="absolute left-3 top-3 z-10 flex items-center gap-2 rounded-full border border-white/30 bg-[#020912]/80 px-2.5 py-1.5 backdrop-blur-sm md:left-5 md:top-5 md:gap-2.5 md:px-3.5 md:py-2">
              <span className="font-serif text-xs font-bold text-[#8DB65A] md:text-sm">
                03
              </span>
              <span className="h-3 w-px bg-white/30" />
              <span className="text-[9px] font-bold uppercase tracking-[1.2px] text-white/90 md:text-[10px] md:tracking-[1.5px]">
                Residential
              </span>
            </div>

            {/* Live badge */}
            <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-full border border-[#8DB65A]/40 bg-[#020912]/80 px-2.5 py-1.5 backdrop-blur-sm md:right-5 md:top-5 md:gap-2 md:px-3.5 md:py-2">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#8DB65A] opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-[#8DB65A]" />
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[1.2px] text-[#8DB65A] md:text-[10px] md:tracking-[1.5px]">
                Concept Project
              </span>
            </div>

            <img
              src={imgv}
              alt="Contemporary Villa with solar panels"
              width="1600"
              height="700"
              loading="lazy"
              decoding="async"
              className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-105 md:aspect-[16/7]"
            />

            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#020912]/40 via-transparent to-transparent" />
          </div>
        </div>
      </motion.section>

      {/* =====================================================
          PROJECT OVERVIEW — DARK
      ===================================================== */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden bg-[#020912] px-5 py-16 text-[#F7F8F4] md:px-14 md:py-24"
      >
        {/* Background orbs */}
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

        <div className="relative mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">

            {/* LEFT — Project Meta Info */}
            <div className="md:col-span-5">
              <AIBadge icon={Info} dark>
                PROJECT OVERVIEW
              </AIBadge>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="mt-6 space-y-5 md:mt-8 md:space-y-6"
              >
                {/* Property Type */}
                <motion.div
                  variants={staggerItem}
                  className="flex items-start gap-3 md:gap-4"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#8DB65A]/15 text-[#8DB65A] md:size-11">
                    <Home size={16} strokeWidth={2} className="md:h-[18px] md:w-[18px]" aria-hidden="true" />
                  </div>
                  <div className="pt-1">
                    <p className="text-[9px] font-bold uppercase tracking-[1.2px] text-white/55 md:text-[10px] md:tracking-[1.5px]">
                      Property Type
                    </p>
                    <p className="mt-1 text-sm font-bold text-white md:text-base">
                      Residential
                    </p>
                  </div>
                </motion.div>

                {/* System Capacity */}
                <motion.div
                  variants={staggerItem}
                  className="flex items-start gap-3 md:gap-4"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#8DB65A]/15 text-[#8DB65A] md:size-11">
                    <Zap size={16} strokeWidth={2} className="md:h-[18px] md:w-[18px]" aria-hidden="true" />
                  </div>
                  <div className="pt-1">
                    <p className="text-[9px] font-bold uppercase tracking-[1.2px] text-white/55 md:text-[10px] md:tracking-[1.5px]">
                      System Capacity
                    </p>
                    <p className="mt-1 text-sm font-bold text-white md:text-base">
                      10 kW (Estimated)
                    </p>
                  </div>
                </motion.div>

                {/* Location */}
                <motion.div
                  variants={staggerItem}
                  className="flex items-start gap-3 md:gap-4"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#8DB65A]/15 text-[#8DB65A] md:size-11">
                    <MapPin size={16} strokeWidth={2} className="md:h-[18px] md:w-[18px]" aria-hidden="true" />
                  </div>
                  <div className="pt-1">
                    <p className="text-[9px] font-bold uppercase tracking-[1.2px] text-white/55 md:text-[10px] md:tracking-[1.5px]">
                      Location
                    </p>
                    <p className="mt-1 text-sm font-bold text-white md:text-base">
                      Lahore, Pakistan
                    </p>
                  </div>
                </motion.div>

                {/* Status */}
                <motion.div
                  variants={staggerItem}
                  className="flex items-start gap-3 md:gap-4"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#8DB65A]/15 text-[#8DB65A] md:size-11">
                    <Check size={16} strokeWidth={2} className="md:h-[18px] md:w-[18px]" aria-hidden="true" />
                  </div>
                  <div className="pt-1">
                    <p className="text-[9px] font-bold uppercase tracking-[1.2px] text-white/55 md:text-[10px] md:tracking-[1.5px]">
                      Status
                    </p>
                    <p className="mt-1 text-sm font-bold text-white md:text-base">
                      Concept Project
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* RIGHT — Content */}
            <div className="md:col-span-7">
              <h2 className="font-serif text-2xl leading-[1.15] tracking-[-0.5px] md:text-5xl md:leading-tight">
                Solar planning integrated
                <br />
                with modern living
                <span className="text-[#8DB65A]">.</span>
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/75 md:mt-6 md:text-base md:leading-7">
                This concept explores how solar planning can be considered
                alongside the architectural character of a contemporary
                residential property while focusing on household electricity
                usage and energy requirements.
              </p>

              {/* Meta grid */}
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="mt-8 grid grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-3 md:mt-10 md:gap-4 md:pt-8"
              >
                {[
                  { label: "Property", value: "Residential" },
                  { label: "Location", value: "Lahore, Pakistan" },
                  { label: "Approach", value: "Solar Planning" },
                ].map((item) => (
                  <motion.div
                    key={item.label}
                    variants={staggerItem}
                    className="rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm md:rounded-2xl md:p-4"
                  >
                    <p className="text-[9px] font-bold tracking-[1.2px] text-[#8DB65A] md:text-[10px] md:tracking-[1.5px]">
                      {item.label.toUpperCase()}
                    </p>
                    <p className="mt-1.5 text-xs font-bold text-white md:text-sm">
                      {item.value}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

          </div>
        </div>
      </motion.section>

      {/* =====================================================
          CHALLENGE / APPROACH
      ===================================================== */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="px-5 py-16 md:px-14 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">

            {/* CHALLENGE */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <AIBadge icon={Sparkles}>THE CHALLENGE</AIBadge>

              <h2 className="mt-4 font-serif text-2xl leading-[1.15] tracking-[-0.5px] md:mt-5 md:text-4xl md:leading-tight">
                Balancing energy needs
                <br />
                with the character of the property.
              </h2>

              <p className="mt-4 text-sm leading-6 text-[#101620]/75 md:mt-6 md:text-base md:leading-7">
                A contemporary home combines specific architectural choices
                with everyday household energy requirements. Solar planning
                therefore needs to consider both the property and the people
                using it.
              </p>
            </motion.div>

            {/* APPROACH */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <AIBadge icon={Check}>THE APPROACH</AIBadge>

              <h2 className="mt-4 font-serif text-2xl leading-[1.15] tracking-[-0.5px] md:mt-5 md:text-4xl md:leading-tight">
                Planning around usage,
                <br />
                space, and future energy goals.
              </h2>

              <p className="mt-4 text-sm leading-6 text-[#101620]/75 md:mt-6 md:text-base md:leading-7">
                The concept uses household energy information, property
                details, and user requirements to create an illustrative
                recommendation that makes possible solar options easier to
                understand.
              </p>
            </motion.div>

          </div>
        </div>
      </motion.section>

      {/* =====================================================
          SECOND IMAGE
      ===================================================== */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="px-5 pb-16 md:px-14 md:pb-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="group relative overflow-hidden rounded-2xl border-2 border-[#101620]/10 md:rounded-3xl">
            {/* Number badge */}
            <div className="absolute left-3 top-3 z-10 flex items-center gap-2 rounded-full border border-white/30 bg-[#020912]/80 px-2.5 py-1.5 backdrop-blur-sm md:left-5 md:top-5 md:gap-2.5 md:px-3.5 md:py-2">
              <span className="font-serif text-xs font-bold text-[#8DB65A] md:text-sm">
                04
              </span>
              <span className="h-3 w-px bg-white/30" />
              <span className="text-[9px] font-bold uppercase tracking-[1.2px] text-white/90 md:text-[10px] md:tracking-[1.5px]">
                Overview
              </span>
            </div>

            <img
              src={imgd}
              alt="Contemporary villa with rooftop solar panels"
              width="1600"
              height="700"
              loading="lazy"
              decoding="async"
              className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-105 md:aspect-[16/7]"
            />

            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#020912]/40 via-transparent to-transparent" />
          </div>
        </div>
      </motion.section>

      {/* =====================================================
          PLANNING APPROACH — CENTERED
      ===================================================== */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="border-t border-[#101620]/10 px-5 py-16 md:px-14 md:py-24"
      >
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block"
          >
            <AIBadge icon={Sparkles}>PLANNING APPROACH</AIBadge>
          </motion.div>

          <h2 className="mt-5 font-serif text-2xl leading-[1.15] tracking-[-0.5px] md:mt-6 md:text-5xl md:leading-tight">
            From a modern property
            <br />
            to an estimated solar plan
            <span className="text-[#4F7130]">.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[#101620]/75 md:mt-6 md:text-base md:leading-7">
            This project demonstrates how property information, household
            energy usage, and individual requirements can come together
            in a simple solar planning experience.
          </p>

          <Link
            to="/plan"
            className="group mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#101620] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#101620]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4F7130] hover:shadow-xl hover:shadow-[#4F7130]/30 md:mt-8 md:px-7"
          >
            Try Solar Planning
            <span className="flex size-5 items-center justify-center rounded-full bg-white/15 md:size-6">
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

      {/* =====================================================
          DISCLAIMER
      ===================================================== */}
      <section className="bg-[#EEF0EA] px-5 py-8 md:px-14 md:py-10">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#101620]/15 bg-white/60 px-3 py-1.5 md:px-3.5">
            <span className="flex size-4 items-center justify-center rounded-full bg-[#101620]/10 text-[#101620]/60">
              <Info size={9} strokeWidth={3} aria-hidden="true" />
            </span>
            <p className="text-[9px] font-bold tracking-[1.2px] text-[#101620]/60 md:text-[10px] md:tracking-[1.5px]">
              PLANNING ESTIMATE
            </p>
          </div>

          <p className="mt-3 text-[11px] leading-5 text-[#101620]/65 md:mt-4 md:text-xs">
            This is a fictional demo project. Any solar planning concepts
            or estimates shown are illustrative and are not professional
            engineering or financial calculations.
          </p>
        </div>
      </section>

      {/* =====================================================
          BACK TO PROJECTS — DARK
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#050f1a] px-5 py-16 text-[#F7F8F4] md:px-14 md:py-24">
        {/* Background orbs */}
        <div className="pointer-events-none absolute inset-0">
          <motion.div
            animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#8DB65A]/15 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -50, 0], y: [0, 50, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#8DB65A]/15 blur-3xl"
          />
        </div>

        <div className="relative mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-8">
          <div>
            <AIBadge icon={Sparkles} dark>
              EXPLORE MORE
            </AIBadge>

            <h2 className="mt-4 font-serif text-2xl leading-[1.15] tracking-[-0.5px] md:mt-5 md:text-5xl md:leading-tight">
              Explore Our
              <br />
              Projects
              <span className="text-[#8DB65A]">.</span>
            </h2>

            <div className="mt-3 flex items-center gap-2 text-[10px] font-medium text-white/65 md:text-xs">
              <MapPin size={12} className="text-[#8DB65A] md:h-[13px] md:w-[13px]" strokeWidth={2} aria-hidden="true" />
              Discover more solar planning concepts
            </div>
          </div>

          <Link
            to="/projects"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-[#8DB65A]/40 bg-[#8DB65A]/10 px-5 py-3 text-xs font-bold text-[#8DB65A] transition-all duration-300 hover:border-[#8DB65A] hover:bg-[#8DB65A] hover:text-[#020912] md:gap-3 md:px-6 md:py-3.5 md:text-sm"
          >
            View All Projects
            <ArrowRight
              size={14}
              strokeWidth={2.5}
              className="transition-transform duration-300 group-hover:translate-x-1 md:h-[15px] md:w-[15px]"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Villa;