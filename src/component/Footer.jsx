import React from "react";
import { ArrowRight, Mail, MapPin, Phone, Sparkles, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#020912] px-6 pt-20 text-white md:px-14 md:pt-24">

      {/* Background orbs */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#8DB65A]/10 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, 50, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#8DB65A]/10 blur-3xl"
        />
      </div>

      <div className="relative mx-auto max-w-7xl">

        {/* =====================================================
            MAIN FOOTER — 4 columns
        ===================================================== */}
        <div className="grid grid-cols-1 gap-12 pb-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">

          {/* ============================================
              BRAND — Wide column
          ============================================ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="sm:col-span-2 lg:col-span-5"
          >
            {/* Logo */}
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="relative">
                <svg
                  width="52"
                  height="52"
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="50" cy="50" r="45" stroke="#8BC34A" strokeWidth="4" />
                  <circle cx="50" cy="38" r="13" fill="#FFD83D" />
                  <path
                    d="M50 16V10M50 66V60M28 38H22M78 38H72"
                    stroke="#FFD83D"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M34 22L30 18M66 22L70 18"
                    stroke="#FFD83D"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path d="M18 72L38 47L50 60L62 45L84 72H18Z" fill="#F5F5F5" />
                  <path d="M38 47L50 60L43 72H27L38 47Z" fill="#263238" />
                  <path
                    d="M38 53L58 48L68 66L45 69L38 53Z"
                    fill="#174B73"
                    stroke="#D9F2FF"
                    strokeWidth="2"
                  />
                  <path
                    d="M44 52L51 67M51 50L58 66M58 49L65 65"
                    stroke="#D9F2FF"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M40 57L61 53M42 62L64 58"
                    stroke="#D9F2FF"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M25 69C35 68 43 72 48 80C38 82 28 78 25 69Z"
                    fill="#8BC34A"
                  />
                  <path
                    d="M28 71C34 73 39 76 44 79"
                    stroke="#D9FF8C"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div>
                <h2 className="text-xl font-bold leading-5 tracking-[1px]">
                  Smart Solar
                </h2>
                <p className="mt-1 text-[11px] font-bold tracking-[6px] text-[#8DB65A]">
                  SOLUTIONS
                </p>
              </div>
            </Link>

            {/* Description */}
            <p className="mt-7 max-w-md text-sm leading-6 text-white/60">
              Smarter solar planning for properties, energy needs, and a
              more informed energy future.
            </p>

            {/* Trust badges */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              {["Clear Guidance", "Smarter Energy", "Real Insights"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="flex size-4 items-center justify-center rounded-full bg-[#8DB65A]/20 text-[#8DB65A]">
                    <Check size={9} strokeWidth={3} />
                  </span>
                  <p className="text-[10px] font-bold tracking-[1.5px] text-white/50 uppercase">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            {/* Badge */}
            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#8DB65A]/40 bg-[#8DB65A]/10 px-3 py-1.5">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#8DB65A] opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-[#8DB65A]" />
              </span>
              <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#8DB65A]">
                Demo / Concept Website
              </p>
            </div>
          </motion.div>

          {/* ============================================
              EXPLORE
          ============================================ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <h3 className="text-[11px] font-bold uppercase tracking-[2px] text-[#8DB65A]">
              Explore
            </h3>

            <div className="mt-5 flex flex-col gap-3">
              {[
                { name: "Home", path: "/" },
                { name: "Solutions", path: "/solutions" },
                { name: "Projects", path: "/projects" },
                { name: "About", path: "/about" },
                { name: "Contact", path: "/contact" },
              ].map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="group flex items-center gap-2 text-sm font-medium text-white/60 transition hover:text-[#8DB65A]"
                >
                  <span className="h-px w-0 bg-[#8DB65A] transition-all duration-300 group-hover:w-3" />
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* ============================================
              SOLUTIONS
          ============================================ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-2"
          >
            <h3 className="text-[11px] font-bold uppercase tracking-[2px] text-[#8DB65A]">
              Solutions
            </h3>

            <div className="mt-5 flex flex-col gap-3">
              {[
                "Residential Solar",
                "Commercial Solar",
                "Solar + Battery",
                "Solar Maintenance",
              ].map((item) => (
                <Link
                  key={item}
                  to="/solutions"
                  className="group flex items-center gap-2 text-sm font-medium text-white/60 transition hover:text-[#8DB65A]"
                >
                  <span className="h-px w-0 bg-[#8DB65A] transition-all duration-300 group-hover:w-3" />
                  {item}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* ============================================
              CONTACT
          ============================================ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <h3 className="text-[11px] font-bold uppercase tracking-[2px] text-[#8DB65A]">
              Get In Touch
            </h3>

            <div className="mt-5 space-y-4">

              {/* Location */}
              <div className="flex items-start gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#8DB65A]/15 text-[#8DB65A]">
                  <MapPin size={14} strokeWidth={2} />
                </span>
                <div className="pt-1">
                  <p className="text-sm font-medium text-white/85">
                    Bannu, Pakistan
                  </p>
                </div>
              </div>

              {/* Email */}
              <a
                href="mailto:hello@smartsolarsolutions.demo"
                className="group flex items-start gap-3"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#8DB65A]/15 text-[#8DB65A] transition group-hover:bg-[#8DB65A] group-hover:text-[#020912]">
                  <Mail size={14} strokeWidth={2} />
                </span>
                <div className="pt-1">
                  <p className="break-all text-sm font-medium text-white/85 transition group-hover:text-[#8DB65A]">
                    hello@smartsolarsolutions.demo
                  </p>
                </div>
              </a>

              {/* Phone */}
              <a
                href="tel:+923000000000"
                className="group flex items-start gap-3"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#8DB65A]/15 text-[#8DB65A] transition group-hover:bg-[#8DB65A] group-hover:text-[#020912]">
                  <Phone size={14} strokeWidth={2} />
                </span>
                <div className="pt-1">
                  <p className="text-sm font-medium text-white/85 transition group-hover:text-[#8DB65A]">
                    +92 300 0000000
                  </p>
                </div>
              </a>

            </div>

            {/* CTA */}
            <Link
              to="/contact"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#8DB65A] px-5 py-2.5 text-sm font-bold text-[#020912] shadow-lg shadow-[#8DB65A]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#9FC96A] hover:shadow-xl hover:shadow-[#8DB65A]/40"
            >
              Talk to Smart Solar
              <span className="flex size-5 items-center justify-center rounded-full bg-[#020912]/15">
                <ArrowRight
                  size={11}
                  strokeWidth={3}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </motion.div>

        </div>

        {/* =====================================================
            DIVIDER with center badge
        ===================================================== */}
        <div className="relative flex items-center justify-center">
          <div className="h-px w-full bg-white/10" />
          <div className="absolute inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#020912] px-4 py-2">
            <Sparkles size={11} className="text-[#8DB65A]" strokeWidth={2.5} />
            <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-[#8DB65A]">
              Clear Guidance · Smarter Planning
            </p>
          </div>
        </div>

        {/* =====================================================
            BOTTOM BAR
        ===================================================== */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col items-center justify-between gap-5 py-8 md:flex-row"
        >
          <p className="text-center text-xs font-medium text-white/45 md:text-left">
            © 2026 Smart Solar Solutions · Demo / Concept Website
          </p>

          <div className="flex items-center gap-7">
            <span className="text-xs font-medium text-white/45 cursor-default">Privacy</span>
            <span className="text-xs font-medium text-white/45 cursor-default">Terms</span>
            <Link
              to="/"
              className="group inline-flex items-center gap-1.5 text-xs font-medium text-white/45 transition hover:text-[#8DB65A]"
            >
              Back to top
              <ArrowRight
                size={12}
                strokeWidth={2.5}
                className="-rotate-90 transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </motion.div>

      </div>
    </footer>
  );
}

export default Footer;