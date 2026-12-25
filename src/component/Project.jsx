import React from "react";
import {
  ArrowRight,
  Info,
  MapPin,
  House,
  BatteryCharging,
  Zap,
  Building2,
} from "lucide-react";
import { motion } from "motion/react";
import hom from "../assets/home.webp";
import hom2 from "../assets/villa.webp";
import hom3 from "../assets/busn.webp";
import { Link } from "react-router-dom";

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

// =========================================================
// PROJECTS DATA
// =========================================================

const PROJECTS = [
  {
    number: "01",
    image: hom,
    title: "Modern Family Home",
    location: "Bannu, Pakistan",
    type: "Residential Solar",
    TypeIcon: House,
    capacity: "8 kW",
    description:
      "A residential solar concept designed around everyday household energy usage and rooftop space.",
    link: "/projectD",
    reverse: false,
  },
  {
    number: "02",
    image: hom2,
    title: "Contemporary Villa",
    location: "Islamabad, Pakistan",
    type: "Solar + Battery",
    TypeIcon: BatteryCharging,
    capacity: "10 kW",
    description:
      "A solar and battery concept focused on energy flexibility and backup requirements.",
    link: "/villa",
    reverse: true,
  },
  {
    number: "03",
    image: hom3,
    title: "Small Business Facility",
    location: "Peshawar, Pakistan",
    type: "Commercial Solar",
    TypeIcon: Building2,
    capacity: "15 kW",
    description:
      "A commercial solar concept designed around daytime energy consumption and long-term energy efficiency.",
    link: "/energy",
    reverse: false,
  },
];

// =========================================================
// MAIN COMPONENT
// =========================================================

function Project() {
  return (
    <section className="relative overflow-hidden bg-[#020912] px-5 py-16 text-white md:px-14 md:py-24">

      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-[#8DB65A]/8 blur-3xl" />
        <div className="absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-[#8DB65A]/8 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">

        {/* HEADER */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-[10px] font-bold uppercase tracking-[2.5px] text-[#8DB65A] md:text-xs md:tracking-[3px]">
            Selected Projects
          </p>

          <h2 className="mt-4 font-serif text-3xl leading-[1.1] tracking-[-1px] text-white md:text-5xl md:leading-tight">
            Solar Solutions in Action
            <span className="text-[#8DB65A]">.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-white/70 md:text-base md:leading-7">
            Explore selected installations and solar planning examples designed
            around different properties, energy needs, and goals.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#6F963F]/40 bg-[#6F963F]/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[1.8px] text-[#8DB65A] md:px-4 md:text-[11px] md:tracking-[2px]">
            <Info size={12} strokeWidth={2.5} aria-hidden="true" />
            Demo / Concept Projects
          </div>
        </motion.div>

        {/* PROJECTS */}
        <div className="mt-12 flex flex-col gap-16 md:mt-20 md:gap-24">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>

      </div>
    </section>
  );
}

// =========================================================
// PROJECT CARD COMPONENT
// =========================================================

function ProjectCard({ project }) {
  const {
    number,
    image,
    title,
    location,
    type,
    TypeIcon,
    capacity,
    description,
    link,
    reverse,
  } = project;

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-12"
    >

      {/* IMAGE */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`group md:col-span-7 ${reverse ? "md:order-2" : "md:order-1"}`}
      >
        <div className="relative overflow-hidden rounded-2xl border-2 border-white/10 md:rounded-3xl">

          {/* ✅ FIX: aspect-video wapas */}
          <img
            src={image}
            alt={title}
            width="1000"
            height="562"
            loading="lazy"
            decoding="async"
            className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Gradient overlay */}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#020912]/60 via-transparent to-transparent" />

          {/* Number badge */}
          <div className="absolute left-3 top-3 flex items-center gap-2 md:left-5 md:top-5 md:gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl border-2 border-[#8DB65A]/40 bg-[#020912]/80 backdrop-blur-sm md:size-14 md:rounded-2xl">
              <span className="font-serif text-lg font-bold text-[#8DB65A] md:text-2xl">
                {number}
              </span>
            </div>
          </div>

          {/* Demo badge */}
          <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full border border-white/20 bg-[#020912]/80 px-2.5 py-1 backdrop-blur-sm md:bottom-5 md:right-5 md:gap-2 md:px-3 md:py-1.5">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#8DB65A] opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-[#8DB65A]" />
            </span>
            <span className="text-[9px] font-bold uppercase tracking-[1.2px] text-white/90 md:text-[10px] md:tracking-[1.5px]">
              Demo
            </span>
          </div>

        </div>
      </motion.div>

      {/* CONTENT */}
      <motion.div
        initial={{ opacity: 0, x: reverse ? 30 : -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className={`md:col-span-5 ${reverse ? "md:order-1" : "md:order-2"}`}
      >

        {/* Number + line */}
        <div className="flex items-center gap-4">
          <span className="font-serif text-4xl font-bold leading-none text-[#8DB65A] md:text-6xl">
            {number}
          </span>
          <div className="h-px flex-1 bg-linear-to-r from-[#8DB65A] to-transparent" />
        </div>

        {/* Title */}
        <h3 className="mt-5 font-serif text-xl leading-[1.1] tracking-[-0.5px] text-white md:mt-6 md:text-4xl md:leading-tight">
          {title}
        </h3>

        {/* Meta info */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5 md:mt-5 md:gap-2">
          <MetaBadge Icon={MapPin} text={location} />
          <MetaBadge Icon={TypeIcon} text={type} />
          <MetaBadge Icon={Zap} text={capacity} highlight />
        </div>

        {/* Description */}
        <p className="mt-4 text-xs leading-6 text-white/70 md:mt-5 md:text-base md:leading-7">
          {description}
        </p>

        {/* CTA */}
        <div className="mt-6 md:mt-7">
          <Link
            to={link}
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-[#8DB65A]/40 bg-[#8DB65A]/5 px-4 py-2.5 text-xs font-bold text-[#8DB65A] transition-all duration-300 hover:border-[#8DB65A] hover:bg-[#8DB65A] hover:text-[#020912] md:gap-3 md:px-5 md:text-sm"
          >
            View Project
            <ArrowRight
              size={14}
              strokeWidth={2.5}
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

      </motion.div>

    </motion.div>
  );
}

// =========================================================
// META BADGE
// =========================================================

function MetaBadge({ Icon, text, highlight = false }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition md:gap-2 md:px-3 md:py-1.5 md:text-xs ${
        highlight
          ? "border-[#8DB65A]/40 bg-[#8DB65A]/10 text-[#8DB65A]"
          : "border-white/10 bg-white/5 text-white/80"
      }`}
    >
      <Icon
        size={12}
        strokeWidth={2.2}
        className="text-[#8DB65A] md:h-[13px] md:w-[13px]"
        aria-hidden="true"
      />
      {text}
    </span>
  );
}

export default Project;