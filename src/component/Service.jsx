import React from "react";
import {
  ArrowRight,
  ClipboardList,
  House,
  BatteryCharging,
  Smartphone,
  Sun,
  Trees,
} from "lucide-react";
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
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

// =========================================================
// SERVICES DATA
// =========================================================

const SERVICES = [
  {
    number: "01",
    Icon: ClipboardList,
    title: "Solar Planning",
    text: "Plan the right system for your property. Create an estimated solar plan based on your property, energy usage, available space, and requirements.",
  },
  {
    number: "02",
    Icon: House,
    title: "Residential Solar",
    text: "Power your home with solar. Explore a residential solar setup designed around your home's energy needs and everyday electricity usage.",
  },
  {
    number: "03",
    Icon: BatteryCharging,
    title: "Solar + Battery",
    text: "Generate energy. Store what you need. Combine solar generation with battery storage for greater energy flexibility and backup power.",
  },
  {
    number: "04",
    Icon: Smartphone,
    title: "Energy Monitoring",
    text: "Understand your energy. Monitor solar generation and energy usage to make smarter decisions about your system.",
  },
];

// =========================================================
// MAIN COMPONENT
// =========================================================

function Service() {
  return (
    <section className="relative overflow-hidden bg-[#F1F3E9] px-5 py-12 md:px-14 md:py-16">

      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-[#8DB65A]/6 blur-3xl" />
        <div className="absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-[#8DB65A]/6 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-10 md:flex-row md:items-center md:gap-16">

        {/* =====================================================
            LEFT SIDE — Text + Illustration
        ===================================================== */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="flex w-full flex-col md:w-1/2"
        >

          {/* Label badge */}
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#6F963F]/30 bg-[#6F963F]/10 px-3.5 py-1.5">
            <Sun size={13} className="text-[#6F963F]" strokeWidth={2.5} />
            <p className="text-[10px] font-bold tracking-[2px] text-[#6F963F]">
              SOLAR SOLUTIONS
            </p>
          </div>

          {/* Heading — fixed line-height */}
          <h2 className="mt-4 font-serif text-3xl leading-[1.1] tracking-[-1px] text-[#101620] md:text-5xl md:leading-[1.05]">
            Solutions Built
            <br />
            Around Your
            <br />
            <span className="text-[#6F963F]">Energy Needs.</span>
          </h2>

          {/* Subtitle */}
          <p className="mt-4 max-w-lg text-sm leading-6 text-[#101620]/70 md:text-base md:leading-7">
            Explore solar solutions designed around your property,
            energy usage, and long-term energy goals.
          </p>

          {/* Illustration — scale down on mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative mt-6 flex h-36 items-end justify-center md:mt-8 md:h-44"
          >
            {/* Background circle */}
            <div className="absolute bottom-3 left-[25%] h-16 w-16 rounded-full bg-[#E4E8D9] md:h-20 md:w-20" />

            {/* Sun */}
            <Sun
              size={26}
              strokeWidth={1.4}
              className="absolute left-1/2 top-2 -translate-x-1/2 text-[#101620] md:h-[30px] md:w-[30px]"
            />

            <div className="relative z-10 scale-90 md:scale-100">
              {/* Roof line */}
              <div className="absolute -left-1 -top-9 h-15 w-30 skew-x-[-35deg] border-l-2 border-t-2 border-[#101620]" />

              {/* Main house */}
              <div className="relative h-16 w-32 border-2 border-[#101620] bg-[#F7F8F4]">
                {/* Door */}
                <div className="absolute bottom-0 left-4 h-8 w-6 border-2 border-b-0 border-[#101620]" />
                <div className="absolute bottom-4 left-8 h-1 w-1 rounded-full bg-[#6F963F]" />

                {/* Window */}
                <div className="absolute right-5 top-6 h-4 w-6 border-2 border-[#101620]">
                  <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#101620]" />
                  <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[#101620]" />
                </div>

                {/* Solar panel on roof */}
                <div className="absolute -right-1 -top-9 h-8 w-12 border border-[#101620] bg-[#E4E8D9]">
                  <div className="flex h-full">
                    <div className="w-1/3 border-r border-[#101620]" />
                    <div className="w-1/3 border-r border-[#101620]" />
                    <div className="w-1/3" />
                  </div>
                  <div className="absolute inset-0 flex flex-col">
                    <div className="h-1/2 border-b border-[#101620]" />
                    <div className="h-1/2" />
                  </div>
                </div>
              </div>

              {/* Trees */}
              <div className="absolute -right-12 bottom-0">
                <Trees size={36} strokeWidth={1.4} className="text-[#6F963F] md:h-[40px] md:w-[40px]" />
              </div>
            </div>

            {/* Ground line */}
            <div className="absolute bottom-0 left-4 right-4 h-px bg-[#6F963F]" />

            {/* Ground bumps */}
            <div className="absolute bottom-0 left-4 flex items-end gap-1">
              <div className="h-2.5 w-4 rounded-full border border-b-0 border-[#6F963F]" />
              <div className="h-4 w-5 rounded-full border border-b-0 border-[#6F963F]" />
              <div className="h-2.5 w-4 rounded-full border border-b-0 border-[#6F963F]" />
            </div>
          </motion.div>

        </motion.div>

        {/* =====================================================
            RIGHT SIDE — 4 Services
        ===================================================== */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="w-full md:w-1/2"
        >

          {SERVICES.map((service, index) => {
            const Icon = service.Icon;
            const isLast = index === SERVICES.length - 1;

            return (
              <motion.div
                key={service.number}
                variants={staggerItem}
                className={`group relative flex min-h-[44px] items-start gap-4 py-4 transition-all duration-300 hover:pl-2 md:py-5 ${
                  !isLast ? "border-b border-[#101620]/10" : ""
                }`}
              >

                {/* Number + line column */}
                <div className="flex shrink-0 flex-col items-center gap-2 pt-0.5">
                  <span className="font-serif text-2xl font-bold text-[#6F963F] transition-colors duration-300 md:text-3xl">
                    {service.number}
                  </span>
                  <div className="h-px w-6 bg-[#6F963F]/30 transition-all duration-300 group-hover:w-10 group-hover:bg-[#8DB65A]" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="font-serif text-base leading-tight tracking-[-0.3px] text-[#101620] transition-colors duration-300 group-hover:text-[#6F963F] md:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-[#101620]/65 md:text-sm md:leading-6">
                    {service.text}
                  </p>
                </div>

                {/* Icon — hidden on mobile */}
                <div className="hidden shrink-0 md:block">
                  <div className="flex size-12 items-center justify-center rounded-2xl border-2 border-[#101620]/10 bg-[#F7F8F4] text-[#101620] transition-all duration-300 group-hover:border-[#8DB65A] group-hover:bg-[#8DB65A] group-hover:text-white">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                </div>

                {/* Arrow — hidden on mobile */}
                <div className="hidden shrink-0 self-center md:block">
                  <ArrowRight
                    size={18}
                    strokeWidth={2.5}
                    className="text-[#6F963F] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </div>

              </motion.div>
            );
          })}

        </motion.div>

      </div>

    </section>
  );
}

export default Service;