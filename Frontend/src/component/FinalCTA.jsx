import React from "react";
import { ArrowRight, Sparkles, Check, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#071225] px-5 py-16 text-white md:px-14 md:py-28">

      {/* Background orbs */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ x: [0, 80, 0], y: [0, -50, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-[#8DB65A]/15 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -60, 0], y: [0, 60, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-[#8DB65A]/15 blur-3xl"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-4xl text-center"
      >

        {/* BADGE */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#8DB65A]/40 bg-[#8DB65A]/10 px-3.5 py-1.5 backdrop-blur-sm md:px-4 md:py-2"
        >
          <Sparkles size={11} className="text-[#8DB65A] md:h-[13px] md:w-[13px]" strokeWidth={2.5} aria-hidden="true" />
          <p className="text-[10px] font-bold tracking-[1.8px] text-[#8DB65A] md:text-[11px] md:tracking-[2.5px]">
            READY TO PLAN?
          </p>
        </motion.div>

        {/* HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 font-serif text-3xl leading-[1.1] tracking-[-1px] md:mt-7 md:text-5xl md:leading-tight"
        >
          Make Solar Work for{" "}
          <span className="relative inline-block">
            <span className="text-[#8DB65A]">You</span>
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="absolute -bottom-1 left-0 h-1 w-full origin-left bg-[#8DB65A]/40 md:h-1.5"
            />
          </span>
          <span className="text-[#8DB65A]">.</span>
        </motion.h2>

        {/* DESCRIPTION */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-white/75 md:mt-6 md:text-lg md:leading-7"
        >
          Explore an estimated solar plan based on your property,
          energy usage, and energy goals.
        </motion.p>

        {/* TRUST INDICATORS */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-4 md:mt-8 md:gap-6"
        >
          {["2-Minute Setup", "No Signup Needed", "Instant Estimate"].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <span className="flex size-4 items-center justify-center rounded-full bg-[#8DB65A]/20 text-[#8DB65A] md:size-5">
                <Check size={10} strokeWidth={3} className="md:h-[11px] md:w-[11px]" aria-hidden="true" />
              </span>
              <p className="text-[10px] font-bold tracking-[1.2px] text-white/65 uppercase md:text-xs md:tracking-[1.5px]">
                {item}
              </p>
            </div>
          ))}
        </motion.div>

        {/* ACTIONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center md:mt-10 md:gap-5"
        >

          {/* PRIMARY */}
          <Link
            to="/plan"
            className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#8DB65A] px-6 py-3.5 text-sm font-bold text-[#020912] shadow-lg shadow-[#8DB65A]/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#9FC96A] hover:shadow-xl hover:shadow-[#8DB65A]/40 md:px-7 md:py-4"
          >
            <Zap size={14} strokeWidth={2.5} className="md:h-[15px] md:w-[15px]" aria-hidden="true" />
            Start Planning
            <span className="flex size-5 items-center justify-center rounded-full bg-[#020912]/15 transition-transform duration-300 group-hover:translate-x-0.5 md:size-6">
              <ArrowRight size={12} strokeWidth={3} className="md:h-[13px] md:w-[13px]" aria-hidden="true" />
            </span>
          </Link>

          {/* SECONDARY */}
          <Link
            to="/contact"
            className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8DB65A]/60 hover:bg-[#8DB65A]/10 hover:text-[#8DB65A] md:px-7 md:py-4"
          >
            Talk to Smart Solar
            <ArrowRight
              size={14}
              strokeWidth={2.5}
              className="transition-transform duration-300 group-hover:translate-x-1 md:h-[15px] md:w-[15px]"
              aria-hidden="true"
            />
          </Link>

        </motion.div>

        {/* DISCLAIMER */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-10 flex items-center justify-center gap-3 md:mt-12 md:gap-4"
        >
          <div className="hidden h-px w-16 bg-[#8DB65A]/30 md:block" />
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 md:px-4 md:py-2">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#8DB65A] opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-[#8DB65A]" />
            </span>
            <p className="text-[9px] font-bold uppercase tracking-[1.5px] text-white/60 md:text-[10px] md:tracking-[1.8px]">
              Illustrative Estimates Only
            </p>
          </div>
          <div className="hidden h-px w-16 bg-[#8DB65A]/30 md:block" />
        </motion.div>

        {/* BOTTOM MESSAGE */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-6 font-serif text-sm leading-tight tracking-[-0.3px] text-white/65 md:text-lg"
        >
          Plan
          <span className="mx-2 text-[#8DB65A] md:mx-3">•</span>
          Compare
          <span className="mx-2 text-[#8DB65A] md:mx-3">•</span>
          Decide
          <span className="text-[#8DB65A]">.</span>
        </motion.p>

      </motion.div>

    </section>
  );
}

export default FinalCTA;