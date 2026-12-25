import React from "react";
import { Sun, Hand, Lightbulb, BatteryCharging } from "lucide-react";
import { motion } from "motion/react";

function Why() {
  return (
    <section className="bg-[#F7F8F4] px-5 py-16 md:px-14 md:py-24">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ stiffness: 100, damping: 15, type: "spring", duration: 0.6 }}
        className="mx-auto max-w-4xl text-center"
      >
        <p className="text-xs font-semibold tracking-[0.2em] text-[#4F7130] md:text-sm">
          WHY SMART SOLAR
        </p>

        <div className="mx-auto mt-3 h-px w-16 bg-[#607B4A]/50" />

        <h2 className="mt-5 text-3xl font-bold leading-[1.1] tracking-tight text-[#071225] md:text-5xl md:leading-[1.05]">
          Smarter Solar.
          <br />
          Built Around You
          <span className="text-[#4F7130]">.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-[#172033]/85 md:text-base md:leading-7">
          We make going solar simpler by helping you understand your energy
          needs, explore the right options, and plan a system around what
          matters most to you.
        </p>
      </motion.div>

      {/* FOUR REASONS */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto mt-10 flex max-w-6xl flex-wrap overflow-hidden rounded-lg border border-[#8A956E]/50"
      >
        {/* 01 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="w-full border-b border-[#8A956E]/50 p-5 md:w-1/2 md:border-b md:border-r md:p-7"
        >
          <div className="flex items-start gap-4 md:gap-5">
            <span className="text-3xl font-light leading-none text-[#8A956E] md:text-4xl">
              01
            </span>
            <div className="h-12 w-px bg-[#8A956E]/50" />
            <div className="flex-1">
              <Sun size={28} strokeWidth={1.4} className="mb-3 text-[#4F7130] md:h-8 md:w-8" />
              <h3 className="text-base font-bold text-[#071225] md:text-lg">
                Personalized Planning
              </h3>
              <p className="mt-2 text-xs leading-5 text-[#172033]/85 md:text-sm md:leading-6">
                Solar recommendations shaped around your property,
                energy usage, and requirements.
              </p>
            </div>
          </div>
        </motion.div>

        {/* 02 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full border-b border-[#8A956E]/50 bg-[#F1F3E9]/60 p-5 md:w-1/2 md:border-b md:p-7"
        >
          <div className="flex items-start gap-4 md:gap-5">
            <span className="text-3xl font-light leading-none text-[#8A956E] md:text-4xl">
              02
            </span>
            <div className="h-12 w-px bg-[#8A956E]/50" />
            <div className="flex-1">
              <Hand size={28} strokeWidth={1.4} className="mb-3 text-[#4F7130] md:h-8 md:w-8" />
              <h3 className="text-base font-bold text-[#071225] md:text-lg">
                Clear & Simple Guidance
              </h3>
              <p className="mt-2 text-xs leading-5 text-[#172033]/85 md:text-sm md:leading-6">
                Understand your options without unnecessary complexity
                or confusing information.
              </p>
            </div>
          </div>
        </motion.div>

        {/* 03 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="w-full border-b border-[#8A956E]/50 p-5 md:w-1/2 md:border-b-0 md:border-r md:p-7"
        >
          <div className="flex items-start gap-4 md:gap-5">
            <span className="text-3xl font-light leading-none text-[#8A956E] md:text-4xl">
              03
            </span>
            <div className="h-12 w-px bg-[#8A956E]/50" />
            <div className="flex-1">
              <Lightbulb size={28} strokeWidth={1.4} className="mb-3 text-[#4F7130] md:h-8 md:w-8" />
              <h3 className="text-base font-bold text-[#071225] md:text-lg">
                Smarter Energy Decisions
              </h3>
              <p className="mt-2 text-xs leading-5 text-[#172033]/85 md:text-sm md:leading-6">
                Use your energy needs and goals to make more informed
                solar choices.
              </p>
            </div>
          </div>
        </motion.div>

        {/* 04 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full bg-[#F1F3E9]/60 p-5 md:w-1/2 md:p-7"
        >
          <div className="flex items-start gap-4 md:gap-5">
            <span className="text-3xl font-light leading-none text-[#8A956E] md:text-4xl">
              04
            </span>
            <div className="h-12 w-px bg-[#8A956E]/50" />
            <div className="flex-1">
              <BatteryCharging size={28} strokeWidth={1.4} className="mb-3 text-[#4F7130] md:h-8 md:w-8" />
              <h3 className="text-base font-bold text-[#071225] md:text-lg">
                Built for Your Future
              </h3>
              <p className="mt-2 text-xs leading-5 text-[#172033]/85 md:text-sm md:leading-6">
                Plan a flexible solar solution that can support your
                changing energy needs.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* BOTTOM LINE */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mx-auto mt-7 flex flex-wrap items-center justify-center gap-3 text-xs text-[#172033]/85 md:text-sm"
      >
        <span>Clear guidance.</span>
        <span className="h-1 w-1 rounded-full bg-[#4F7130]" />
        <span>Smarter planning.</span>
        <span className="h-1 w-1 rounded-full bg-[#4F7130]" />
        <span>Better energy decisions.</span>
      </motion.div>

    </section>
  );
}

export default Why;