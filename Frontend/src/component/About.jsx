import React from "react";
import { ArrowRight } from "lucide-react";
import img from "../assets/about.jpg";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

function About() {
  return (
    <section className="bg-white px-5 py-16 md:px-14 md:py-24">

      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:gap-16">

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ stiffness: 100, damping: 15, type: "spring", duration: 0.6 }}
          className="w-full md:w-1/2"
        >
          <img
            src={img}
            alt="Smart Solar Solutions team planning solar installation"
            width="800"
            height="600"
            loading="lazy"
            decoding="async"
            className="h-64 w-full rounded-2xl object-cover md:h-96 md:rounded-lg"
          />
        </motion.div>

        {/* CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="w-full md:w-1/2"
        >
          <p className="text-[10px] font-bold tracking-[2px] text-[#4F7130] md:text-sm md:font-medium md:tracking-[0.18em]">
            ABOUT SMART SOLAR
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-[#071225] md:mt-5 md:text-5xl md:leading-[1.08]">
            A Smarter Approach
            <br />
            to Solar Energy
            <span className="text-[#4F7130]">.</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-6 text-[#172033]/85 md:mt-5 md:text-lg md:leading-7">
            Smart Solar Solutions brings solar planning and energy
            solutions together in a simpler, more understandable
            experience. We help people explore their options and
            make more informed decisions about their energy future.
          </p>

          {/* BRAND POINTS */}
          <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[10px] font-bold tracking-[1.2px] text-[#4F7130] md:mt-6 md:gap-x-3 md:text-sm md:font-medium md:tracking-wide">
            <span>SMART PLANNING</span>
            <span className="h-1 w-1 rounded-full bg-[#4F7130]" />
            <span>CLEAR GUIDANCE</span>
            <span className="h-1 w-1 rounded-full bg-[#4F7130]" />
            <span>ENERGY FOCUSED</span>
          </div>

          {/* CTA */}
          <Link
            to="/about"
            className="group mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#071225] transition-colors duration-300 hover:text-[#4F7130] md:mt-7 md:text-base"
          >
            About Smart Solar
            <ArrowRight
              size={16}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </motion.div>

      </div>

    </section>
  );
}

export default About;