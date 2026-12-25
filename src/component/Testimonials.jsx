import React from "react";
import { motion } from "motion/react";
import { Sparkles, Star, Check, Quote } from "lucide-react";
import ali from "../assets/hi (1).webp";
import hamza from "../assets/Ali.jpg";
import usman from "../assets/usman.jpg";

// =========================================================
// TESTIMONIALS DATA
// =========================================================

const TESTIMONIALS = [
  {
    n: "01",
    image: ali,
    name: "Ali Raza",
    role: "Homeowner · Bannu",
    quote:
      "Instead of trying to guess what size system I needed, the planning process helped me understand my options clearly.",
    tag: "Residential Planning",
    highlight: false,
  },
  {
    n: "02",
    image: hamza,
    name: "Hamza Ahmed",
    role: "Property Owner · Islamabad",
    quote:
      "The comparison made it much easier to understand the difference between a standard solar setup and adding battery backup.",
    tag: "Solar + Battery",
    highlight: true,
  },
  {
    n: "03",
    image: usman,
    name: "Usman Malik",
    role: "Business Owner · Peshawar",
    quote:
      "I liked that the recommendation was explained around my energy requirements instead of simply showing a generic solar package.",
    tag: "Commercial Planning",
    highlight: false,
  },
];

function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[#F7F8F4] px-5 py-16 md:px-14 md:py-28">

      {/* Background orbs */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-[#8DB65A]/12 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, 50, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-[#8DB65A]/12 blur-3xl"
        />
      </div>

      <div className="relative mx-auto max-w-7xl">

        {/* =====================================================
            HEADER
        ===================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >

          <p className="text-xs font-medium text-[#6F963F] md:text-sm">
            What People Say
          </p>

          <h2 className="mt-4 font-serif text-3xl leading-[1.1] tracking-[-1px] text-[#101620] md:mt-5 md:text-5xl md:leading-tight">
            A Better Way to
            <br />
            Plan Solar
            <span className="text-[#6F963F]">.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-[#101620]/75 md:mt-6 md:text-lg md:leading-7">
            Clear guidance and a simpler planning experience can make
            the transition to solar easier to understand.
          </p>

          {/* Trust indicators */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:mt-8 md:gap-6">
            {["Real Users", "Real Feedback", "Real Results"].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span className="flex size-4 items-center justify-center rounded-full bg-[#8DB65A]/20 text-[#6F963F] md:size-5">
                  <Check size={10} strokeWidth={3} className="md:h-[11px] md:w-[11px]" aria-hidden="true" />
                </span>
                <p className="text-[10px] font-bold uppercase tracking-[1.2px] text-[#101620]/60 md:text-xs md:tracking-[1.5px]">
                  {item}
                </p>
              </div>
            ))}
          </div>

        </motion.div>

        {/* =====================================================
            TESTIMONIALS GRID
        ===================================================== */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-3 md:gap-7">

          {TESTIMONIALS.map((t, index) => (
            <motion.div
              key={t.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border-2 p-5 transition-all duration-500 md:rounded-3xl md:p-7 ${
                t.highlight
                  ? "border-[#8DB65A]/40 bg-gradient-to-br from-[#6F963F]/8 via-white to-[#6F963F]/5 shadow-xl shadow-[#8DB65A]/10"
                  : "border-[#101620]/10 bg-white hover:border-[#8DB65A]/40 hover:shadow-xl hover:shadow-[#8DB65A]/10"
              }`}
            >

              {/* Background decorative quote */}
              <div className="pointer-events-none absolute -right-4 -top-4 text-[#8DB65A]/8">
                <Quote size={100} strokeWidth={1} fill="currentColor" className="md:h-[120px] md:w-[120px]" aria-hidden="true" />
              </div>

              {/* Top row — number + stars */}
              <div className="relative flex items-center justify-between">
                <span className="font-serif text-xl font-bold text-[#8DB65A]/40 md:text-2xl">
                  {t.n}
                </span>

                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={11}
                      className="fill-[#8DB65A] text-[#8DB65A] md:h-[13px] md:w-[13px]"
                      strokeWidth={1}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              {/* Quote mark */}
              <div className="relative mt-4 font-serif text-4xl leading-none text-[#8DB65A] md:mt-5 md:text-5xl">
                "
              </div>

              {/* Quote text */}
              <p className="relative mt-3 flex-1 text-sm leading-6 text-[#101620]/85 md:text-base md:leading-7">
                {t.quote}
              </p>

              {/* Divider */}
              <div className="relative mt-5 h-px w-10 bg-[#8DB65A] md:mt-6 md:w-12" />

              {/* Author */}
              <div className="relative mt-5 flex items-center gap-3 md:mt-6 md:gap-4">
                <div className="relative">
                  <img
                    src={t.image}
                    alt={t.name}
                    width="96"
                    height="96"
                    loading="lazy"
                    decoding="async"
                    className="size-11 rounded-full object-cover ring-2 ring-[#8DB65A]/30 md:size-12"
                  />
                  {/* Verified badge */}
                  <span className="absolute -bottom-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-[#8DB65A] text-white ring-2 ring-white">
                    <Check size={9} strokeWidth={4} aria-hidden="true" />
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#101620]">
                    {t.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#101620]/60">
                    {t.role}
                  </p>
                </div>
              </div>

              {/* Tag */}
              <div className="relative mt-4 flex items-center gap-2 md:mt-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#6F963F]/40 bg-[#6F963F]/10 px-3 py-1.5">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#8DB65A] opacity-75" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-[#8DB65A]" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[1.3px] text-[#6F963F]">
                    {t.tag}
                  </span>
                </span>
              </div>

              {/* Highlight badge */}
              {t.highlight && (
                <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-[#8DB65A] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[1.2px] text-[#02120C] shadow-md shadow-[#8DB65A]/40">
                  <Sparkles size={9} strokeWidth={3} aria-hidden="true" />
                  Featured
                </div>
              )}

            </motion.div>
          ))}

        </div>

        {/* =====================================================
            FOOT NOTE
        ===================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex items-center justify-center gap-3 md:mt-14 md:gap-5"
        >
          <div className="hidden h-px w-20 bg-[#8DB65A]/30 md:block" />
          <div className="flex items-center gap-2 rounded-full border border-[#6F963F]/40 bg-[#6F963F]/10 px-3.5 py-2 md:px-4">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#8DB65A] opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-[#8DB65A]" />
            </span>
            <p className="text-[9px] font-bold uppercase tracking-[1.5px] text-[#6F963F] md:text-[10px] md:tracking-[1.8px]">
              Illustrative User Feedback
            </p>
          </div>
          <div className="hidden h-px w-20 bg-[#8DB65A]/30 md:block" />
        </motion.div>

        {/* =====================================================
            BOTTOM MESSAGE
        ===================================================== */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-6 text-center font-serif text-base leading-tight tracking-[-0.3px] text-[#101620] md:mt-8 md:text-2xl"
        >
          Clear guidance
          <span className="mx-2 text-[#8DB65A] md:mx-3">•</span>
          Personalized planning
          <span className="mx-2 text-[#8DB65A] md:mx-3">•</span>
          Smarter decisions
          <span className="text-[#6F963F]">.</span>
        </motion.p>

      </div>

    </section>
  );
}

export default Testimonials;