import React, { useEffect, useState } from "react";
import { ArrowRight, Sparkles, Target, Zap, Users, TrendingUp, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import Footer from "./Footer";

function AboutPage() {
  const [animationReady, setAnimationReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimationReady(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="bg-[#F7F8F4] text-[#101620]">

      {/* =====================================================
          INTRO
      ===================================================== */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={animationReady ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden px-5 pb-16 pt-28 md:px-14 md:pb-32 md:pt-40"
      >
        {/* Background orbs */}
        <div className="pointer-events-none absolute inset-0">
          <motion.div
            animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-[#8DB65A]/15 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -50, 0], y: [0, 50, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-[#8DB65A]/15 blur-3xl"
          />
        </div>

        <div className="relative mx-auto max-w-6xl">

          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={animationReady ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xs font-medium text-[#6F963F] md:text-sm"
          >
            ABOUT SMART SOLAR
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={animationReady ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 max-w-4xl font-serif text-3xl leading-[1.1] tracking-[-1.5px] md:mt-6 md:text-5xl md:leading-[1.05]"
          >
            Solar planning should
            <br />
            begin with{" "}
            <span className="relative inline-block">
              understanding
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
            className="mt-5 max-w-2xl text-sm leading-7 text-[#101620]/75 md:mt-8 md:text-lg md:leading-8"
          >
            Smart Solar Solutions is a concept project focused on making
            solar planning clearer, more approachable, and easier to
            understand for everyday users.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={animationReady ? { opacity: 1 } : undefined}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-6 flex flex-wrap items-center gap-4 md:mt-10 md:gap-6"
          >
            {["Clear Information", "Thoughtful Planning", "Better Decisions"].map((item) => (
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
          METHOD
      ===================================================== */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="border-t border-[#101620]/10 bg-[#F1F3E9] px-5 py-16 md:px-14 md:py-28"
      >
        <div className="mx-auto max-w-6xl">

          <div className="inline-flex items-center gap-2 rounded-full border border-[#6F963F]/40 bg-white px-3.5 py-1.5 md:px-4 md:py-2">
            <Sparkles size={11} className="text-[#4F7130] md:h-[12px] md:w-[12px]" strokeWidth={2.5} aria-hidden="true" />
            <p className="text-[10px] font-bold tracking-[1.8px] text-[#4F7130] md:tracking-[2px]">
              01 — THE METHOD
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-10 md:mt-10 md:grid-cols-12 md:gap-16">

            <div className="md:col-span-5">
              <h2 className="font-serif text-2xl leading-[1.15] tracking-[-0.5px] md:text-4xl">
                From information
                to a clearer
                <span className="text-[#4F7130]"> solar plan.</span>
              </h2>

              <p className="mt-5 max-w-md text-sm leading-6 text-[#101620]/70 md:mt-6 md:text-base md:leading-7">
                We start with what you actually use, then turn that into
                a clear planning estimate you can understand.
              </p>
            </div>

            <div className="md:col-span-7">
              <div className="divide-y divide-[#101620]/10">

                {[
                  { n: "01", title: "Understand", text: "Property, energy requirements, and how the space is used." },
                  { n: "02", title: "Estimate", text: "A simplified solar planning estimate based on real inputs." },
                  { n: "03", title: "Compare", text: "Different system options side by side, without jargon." },
                  { n: "04", title: "Decide", text: "Move forward toward a professional consultation." },
                ].map((step) => (
                  <motion.div
                    key={step.n}
                    whileHover={{ x: 4 }}
                    className="group flex items-start gap-5 py-5 first:pt-0 last:pb-0 md:gap-6 md:py-6"
                  >
                    <span className="font-serif text-2xl font-bold text-[#4F7130] transition group-hover:scale-110 md:text-4xl">
                      {step.n}
                    </span>

                    <div>
                      <h3 className="text-sm font-bold text-[#101620] md:text-lg">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-[#101620]/75 md:text-base md:leading-6">
                        {step.text}
                      </p>
                    </div>
                  </motion.div>
                ))}

              </div>
            </div>

          </div>

        </div>
      </motion.section>

      {/* =====================================================
          PRINCIPLES
      ===================================================== */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="px-5 py-16 md:px-14 md:py-28"
      >
        <div className="mx-auto max-w-6xl">

          <div className="inline-flex items-center gap-2 rounded-full border border-[#6F963F]/40 bg-[#6F963F]/10 px-3.5 py-1.5 md:px-4 md:py-2">
            <Target size={11} className="text-[#4F7130] md:h-[12px] md:w-[12px]" strokeWidth={2.5} aria-hidden="true" />
            <p className="text-[10px] font-bold tracking-[1.8px] text-[#4F7130] md:tracking-[2px]">
              02 — OUR PRINCIPLES
            </p>
          </div>

          <div className="mt-8 max-w-2xl md:mt-10">
            <h2 className="font-serif text-2xl leading-[1.15] tracking-[-0.5px] md:text-4xl">
              What we believe
              about solar planning.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-3 md:gap-10">

            {[
              { n: "01", icon: Users, title: "Clarity", text: "Solar information should be easy to understand, not buried in technical detail." },
              { n: "02", icon: Target, title: "Context", text: "Every property is different. Planning should reflect how the space is actually used." },
              { n: "03", icon: TrendingUp, title: "Confidence", text: "Users should have a clear starting point before they speak with a professional." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -6 }}
                  className="group rounded-2xl border border-[#101620]/10 bg-white p-6 transition hover:border-[#8DB65A] hover:shadow-xl hover:shadow-[#8DB65A]/10 md:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl font-bold text-[#8DB65A]/20 md:text-4xl">
                      {item.n}
                    </span>
                    <span className="flex size-10 items-center justify-center rounded-xl bg-[#8DB65A]/15 text-[#4F7130] transition group-hover:bg-[#8DB65A] group-hover:text-white md:size-11">
                      <Icon size={18} strokeWidth={2} className="md:h-5 md:w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-lg font-bold text-[#101620] md:mt-6 md:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#101620]/75 md:mt-3 md:text-base md:leading-7">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}

          </div>

        </div>
      </motion.section>

      {/* =====================================================
          APPROACH
      ===================================================== */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="bg-[#F1F3E9] px-5 py-16 md:px-14 md:py-28"
      >
        <div className="mx-auto max-w-6xl">

          <div className="inline-flex items-center gap-2 rounded-full border border-[#6F963F]/40 bg-white px-3.5 py-1.5 md:px-4 md:py-2">
            <Zap size={11} className="text-[#4F7130] md:h-[12px] md:w-[12px]" strokeWidth={2.5} aria-hidden="true" />
            <p className="text-[10px] font-bold tracking-[1.8px] text-[#4F7130] md:tracking-[2px]">
              03 — OUR APPROACH
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-10 md:mt-10 md:grid-cols-12 md:gap-16">

            <div className="md:col-span-5">
              <h2 className="font-serif text-2xl leading-[1.15] tracking-[-0.5px] md:text-4xl">
                We start with the
                property. Then we
                understand the energy.
              </h2>
            </div>

            <div className="md:col-span-7">
              <p className="text-sm leading-6 text-[#101620]/75 md:text-lg md:leading-7">
                Solar planning should not begin with a panel size. It
                should begin by understanding the property, the energy
                being used, and what the people using it actually need.
              </p>

              <div className="mt-8 divide-y divide-[#101620]/10 border-t border-[#101620]/10 md:mt-10">

                {["The property", "Energy usage", "Backup requirements", "Long-term energy goals"].map((item, i) => (
                  <motion.div
                    key={item}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-4 py-4 md:gap-5 md:py-5"
                  >
                    <span className="font-serif text-xs font-bold text-[#4F7130] md:text-sm">
                      0{i + 1}
                    </span>
                    <span className="text-sm font-medium text-[#101620] md:text-base">
                      {item}
                    </span>
                  </motion.div>
                ))}

              </div>
            </div>

          </div>

        </div>
      </motion.section>

      {/* =====================================================
          WHY — DARK
      ===================================================== */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden bg-[#071225] px-5 py-16 text-[#F7F8F4] md:px-14 md:py-28"
      >
        <div className="pointer-events-none absolute inset-0">
          <motion.div
            animate={{ x: [0, 80, 0], y: [0, -40, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#8DB65A]/15 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -60, 0], y: [0, 60, 0] }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#8DB65A]/15 blur-3xl"
          />
        </div>

        <div className="relative mx-auto max-w-6xl">

          <div className="inline-flex items-center gap-2 rounded-full border border-[#8DB65A]/40 bg-[#8DB65A]/10 px-3.5 py-1.5 md:px-4 md:py-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#8DB65A] opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-[#8DB65A]" />
            </span>
            <p className="text-[10px] font-bold tracking-[1.8px] text-[#8DB65A] md:tracking-[2px]">
              04 — WHY WE BUILT IT
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-10 md:mt-10 md:grid-cols-12 md:gap-16">

            <div className="md:col-span-5">
              <h2 className="font-serif text-2xl leading-[1.15] tracking-[-0.5px] md:text-4xl">
                Making solar
                easier to understand.
              </h2>
            </div>

            <div className="md:col-span-7">
              <p className="text-base leading-7 text-white/85 md:text-xl md:leading-9">
                Solar decisions can feel complicated when users are
                presented with technical information before they
                understand what it means for their own property.
              </p>

              <p className="mt-6 text-sm leading-6 text-white/65 md:mt-8 md:text-base md:leading-7">
                Smart Solar Solutions is built around a different
                experience — combining useful information with an
                interactive planning tool.
              </p>

              <p className="mt-6 font-serif text-lg md:mt-8 md:text-2xl">
                Explore. <span className="text-[#8DB65A]">Understand.</span>
                <br />
                Plan. Compare. <span className="text-[#8DB65A]">Connect.</span>
              </p>
            </div>

          </div>

        </div>
      </motion.section>

      {/* =====================================================
          DISCLAIMER
      ===================================================== */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="px-5 py-16 md:px-14 md:py-24"
      >
        <div className="mx-auto max-w-6xl">

          <div className="relative overflow-hidden rounded-2xl border-2 border-[#6F963F]/30 bg-linear-to-br from-[#6F963F]/8 via-white to-[#6F963F]/5 p-6 md:rounded-3xl md:p-10">

            <div className="pointer-events-none absolute -right-8 -top-8 text-[#6F963F]/10">
              <Check size={120} strokeWidth={1} className="md:h-[180px] md:w-[180px]" aria-hidden="true" />
            </div>

            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#6F963F]/40 bg-white px-3 py-1.5">
                <span className="flex size-4 items-center justify-center rounded-full bg-[#6F963F] text-white">
                  <Check size={10} strokeWidth={3} aria-hidden="true" />
                </span>
                <p className="text-[9px] font-bold uppercase tracking-[1.5px] text-[#4F7130] md:text-[10px] md:tracking-[1.8px]">
                  Responsible Approach
                </p>
              </div>

              <h2 className="mt-4 max-w-2xl font-serif text-xl leading-tight tracking-[-0.5px] md:mt-5 md:text-3xl">
                Planning estimates are a starting point — not a final
                engineering assessment.
              </h2>

              <div className="mt-5 max-w-3xl space-y-3 md:mt-6 md:space-y-4">
                <p className="text-sm leading-6 text-[#101620]/75 md:text-base md:leading-7">
                  Smart Solar Solutions uses simplified assumptions to
                  demonstrate how an interactive solar planning
                  experience can work.
                </p>

                <p className="text-sm leading-6 text-[#101620]/70 md:text-base md:leading-7">
                  The planner is a frontend demonstration and does not
                  replace professional engineering assessment, site
                  inspection, electricity tariff analysis, or final
                  system design.
                </p>
              </div>
            </div>

          </div>

        </div>
      </motion.section>

      {/* =====================================================
          CTA
      ===================================================== */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="border-t border-[#101620]/10 px-5 py-16 md:px-14 md:py-28"
      >
        <div className="mx-auto max-w-6xl">

          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-16">

            <div className="md:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#6F963F]/40 bg-[#6F963F]/10 px-3.5 py-1.5 md:px-4">
                <Sparkles size={11} className="text-[#4F7130] md:h-[12px] md:w-[12px]" strokeWidth={2.5} aria-hidden="true" />
                <p className="text-[9px] font-bold uppercase tracking-[1.5px] text-[#4F7130] md:text-[10px] md:tracking-[1.8px]">
                  Ready to explore?
                </p>
              </div>

              <h2 className="mt-4 font-serif text-2xl leading-[1.15] tracking-[-0.5px] md:mt-5 md:text-4xl">
                Start with your
                energy needs<span className="text-[#4F7130]">.</span>
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-[#101620]/75 md:mt-4 md:text-lg md:leading-7">
                Explore an estimated solar plan based on your property,
                appliances, and how you use energy.
              </p>
            </div>

            <div className="flex flex-col gap-3 md:col-span-5 md:items-end">

              <Link
                to="/plan"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#101620] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#101620]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4F7130] hover:shadow-xl hover:shadow-[#4F7130]/30 md:px-7"
              >
                Start Solar Planning
                <span className="flex size-5 items-center justify-center rounded-full bg-white/15 md:size-6">
                  <ArrowRight size={12} strokeWidth={3} className="transition-transform duration-300 group-hover:translate-x-0.5 md:h-[13px] md:w-[13px]" aria-hidden="true" />
                </span>
              </Link>

              <Link
                to="/solutions"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#101620]/15 bg-white px-6 py-3 text-sm font-bold text-[#101620] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4F7130] hover:text-[#4F7130]"
              >
                Explore Solutions
                <ArrowRight size={14} strokeWidth={2.5} className="transition-transform duration-300 group-hover:translate-x-1 md:h-[15px] md:w-[15px]" aria-hidden="true" />
              </Link>

            </div>

          </div>

        </div>
      </motion.section>

      <Footer />
    </main>
  );
}

export default AboutPage;