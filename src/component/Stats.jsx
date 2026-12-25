import React from "react";
import { motion } from "motion/react";

function Stats() {
  return (
    <section className="bg-[#071225] px-5 py-12 text-white md:px-14 md:py-14">

      <div className="mx-auto max-w-7xl">

        {/* STATS */}
        <div className="flex flex-col md:flex-row">

          {/* 01 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              stiffness: 100,
              damping: 15,
              type: "spring",
              duration: 0.5,
              delay: 0.05,
            }}
            className="flex flex-1 flex-col items-center justify-center border-b border-white/15 py-5 text-center md:border-b-0 md:border-r md:py-6"
          >
            <h2 className="text-3xl font-semibold tracking-tight text-[#8DB65A] md:text-5xl">
              25+
            </h2>
            <p className="mt-2 text-xs text-white/85 md:text-sm">
              Projects Conceptualized
            </p>
          </motion.div>

          {/* 02 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-1 flex-col items-center justify-center border-b border-white/15 py-5 text-center md:border-b-0 md:border-r md:py-6"
          >
            <h2 className="text-3xl font-semibold tracking-tight text-[#8DB65A] md:text-5xl">
              100+
            </h2>
            <p className="mt-2 text-xs text-white/85 md:text-sm">
              Solar Plans Explored
            </p>
          </motion.div>

          {/* 03 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex flex-1 flex-col items-center justify-center border-b border-white/15 py-5 text-center md:border-b-0 md:border-r md:py-6"
          >
            <h2 className="text-3xl font-semibold tracking-tight text-[#8DB65A] md:text-5xl">
              8–15 kW
            </h2>
            <p className="mt-2 text-xs text-white/85 md:text-sm">
              Typical System Range
            </p>
          </motion.div>

          {/* 04 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-1 flex-col items-center justify-center py-5 text-center md:py-6"
          >
            <h2 className="text-3xl font-semibold tracking-tight text-[#8DB65A] md:text-5xl">
              100%
            </h2>
            <p className="mt-2 text-xs text-white/85 md:text-sm">
              Personalized Planning
            </p>
          </motion.div>

        </div>

        {/* DISCLAIMER */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-6 border-t border-white/10 pt-4 text-center md:mt-7"
        >
          <p className="text-[9px] uppercase tracking-[0.18em] text-white/45 md:text-[10px]">
            Illustrative Project Data
          </p>
        </motion.div>

      </div>

    </section>
  );
}

export default Stats;