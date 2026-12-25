import React from "react";
import { Lightbulb, Zap, BatteryCharging, Sun } from "lucide-react";
import { motion } from "motion/react";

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
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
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
// STEPS DATA
// =========================================================

const STEPS = [
  {
    number: "01",
    Icon: Lightbulb,
    title: "APPLIANCES",
    text: "Add the appliances you normally use. Enter their wattage, quantity, and estimated hours of daily use.",
  },
  {
    number: "02",
    Icon: Zap,
    title: "ENERGY",
    text: "We calculate your estimated daily energy usage from the appliances and their operating hours.",
  },
  {
    number: "03",
    Icon: BatteryCharging,
    title: "LOAD & BACKUP",
    text: "Your peak load is estimated to help size the inverter, while your backup load and hours determine the battery requirement.",
  },
  {
    number: "04",
    Icon: Sun,
    title: "YOUR SOLAR PLAN",
    text: "Get an estimated solar PV size, panel count, inverter, battery capacity, and system cost.",
  },
];

function Work() {
  return (
    <section className="relative overflow-hidden bg-[#F7F8F4] px-5 py-16 md:px-14 md:py-24">
      <div className="relative mx-auto max-w-7xl">

        {/* HOW IT WORKS LABEL */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="mb-2 text-xs font-bold tracking-[2px] text-[#6F963F]"
        >
          HOW IT WORKS
        </motion.p>

        {/* HEADING + DESCRIPTION */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-3xl"
        >
          <h2 className="text-3xl font-bold leading-[1.1] tracking-tight text-[#101620] md:text-5xl md:leading-tight">
            Plan Your Solar in
            <br />
            4 Simple Steps.
          </h2>

          <p className="mt-5 max-w-3xl text-sm leading-6 text-[#101620]/80 md:mt-6 md:text-lg md:leading-7">
            Tell us what you use, how much energy your appliances
            require, and how much backup you need. We'll turn that
            information into an estimated solar plan.
          </p>
        </motion.div>

        {/* 4 STEPS */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 flex flex-col gap-10 md:mt-16 md:flex-row md:items-start md:gap-8"
        >
          {STEPS.map((step, index) => {
            const Icon = step.Icon;
            return (
              <motion.div
                key={step.number}
                variants={staggerItem}
                className="flex-1"
              >
                <div className="flex items-center gap-5">
                  <span className="text-2xl font-bold text-[#6F963F] md:text-3xl">
                    {step.number}
                  </span>

                  {/* Connector line (not on last) */}
                  {index < STEPS.length - 1 && (
                    <div className="hidden h-px flex-1 bg-[#101620]/15 md:block" />
                  )}
                </div>

                <motion.div
                  whileHover={{ scale: 1.08, rotate: 4 }}
                  transition={{ duration: 0.2 }}
                  className="mt-6 inline-block md:mt-7"
                >
                  <Icon
                    size={40}
                    strokeWidth={1.5}
                    className="text-[#101620] md:h-[52px] md:w-[52px]"
                  />
                </motion.div>

                <h3 className="mt-5 text-sm font-bold tracking-[1px] text-[#101620] md:mt-6 md:text-base">
                  {step.title}
                </h3>

                <p className="mt-2 max-w-xs text-xs font-medium leading-5 text-[#101620]/75 md:text-sm md:leading-6">
                  {step.text}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

export default Work;