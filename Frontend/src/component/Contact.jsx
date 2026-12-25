import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  Check,
  AlertCircle,
  Sparkles,
  MessageSquare,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import Footer from "./Footer";

function Contact() {
  const [animationReady, setAnimationReady] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [shakeField, setShakeField] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setAnimationReady(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your phone number";
    } else if (formData.phone.trim().length < 10) {
      newErrors.phone = "Phone number must be at least 10 digits";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please tell us about your project";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validate();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      const firstErrorField = Object.keys(newErrors)[0];
      setShakeField(firstErrorField);
      setTimeout(() => setShakeField(null), 500);
      return;
    }

    setErrors({});
    setStatus("sending");

    await new Promise((resolve) => setTimeout(resolve, 2500));

    setStatus("success");

    setTimeout(() => {
      setFormData({ name: "", email: "", phone: "", message: "" });
      setStatus("idle");
    }, 4000);
  };

  return (
    <main className="bg-[#F7F8F4] text-[#101620]">

      {/* =====================================================
          INTRO SECTION
      ===================================================== */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={animationReady ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden px-5 pb-16 pt-28 md:px-14 md:pb-28 md:pt-40"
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

        <div className="relative mx-auto max-w-7xl">

          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={animationReady ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xs font-medium text-[#6F963F] md:text-sm"
          >
            Contact Smart Solar
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={animationReady ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 max-w-4xl font-serif text-3xl leading-[1.1] tracking-[-1.5px] md:mt-6 md:text-5xl md:leading-[1.05]"
          >
            Let's Start With Your
            <br />
            <span className="relative inline-block">
              Energy Needs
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
            className="mt-5 max-w-2xl text-sm leading-6 text-[#101620]/75 md:mt-8 md:text-lg md:leading-8"
          >
            Have questions about solar planning, system options, or your
            property? Tell us a little about what you need and we'll help
            you understand the next step.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={animationReady ? { opacity: 1 } : undefined}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-6 flex flex-wrap items-center gap-4 md:mt-10 md:gap-6"
          >
            {["24h Response", "Clear Guidance", "Real People"].map((item) => (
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
          CONTACT SECTION
      ===================================================== */}
      <section className="px-5 pb-16 md:px-14 md:pb-28">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#6F963F]/40 bg-[#6F963F]/10 px-3.5 py-1.5 md:gap-2 md:px-4 md:py-2"
          >
            <MessageSquare size={11} className="text-[#4F7130] md:h-[12px] md:w-[12px]" strokeWidth={2.5} aria-hidden="true" />
            <p className="text-[10px] font-bold tracking-[1.5px] text-[#4F7130] md:tracking-[2px]">
              02 — START A CONVERSATION
            </p>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 gap-10 md:mt-10 md:grid-cols-2 md:items-stretch md:gap-16">

            {/* LEFT — Heading + Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col"
            >

              <h2 className="font-serif text-3xl leading-[1.1] tracking-[-1.5px] text-[#101620] md:text-5xl md:leading-[1.05]">
                Tell Us About
                <br />
                Your Project
                <span className="text-[#4F7130]">.</span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-6 text-[#101620]/75 md:mt-6 md:text-lg md:leading-7">
                Whether you are exploring solar for a home, business, or
                backup needs, share a few details and we'll help you
                understand where to begin.
              </p>

              <div className="mt-6 h-px w-full bg-[#101620]/15 md:mt-8" />

              {/* Contact Info */}
              <div className="mt-6 md:mt-8">
                <div className="inline-flex items-center gap-2">
                  <Sparkles size={11} className="text-[#4F7130] md:h-[12px] md:w-[12px]" strokeWidth={2.5} aria-hidden="true" />
                  <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#4F7130] md:text-[11px] md:tracking-[2px]">
                    Or reach us directly
                  </p>
                </div>

                <div className="mt-5 space-y-4 md:mt-6 md:space-y-5">

                  {/* Location */}
                  <motion.div
                    whileHover={{ x: 4 }}
                    className="group flex items-start gap-3 md:gap-4"
                  >
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#6F963F]/15 text-[#4F7130] transition group-hover:bg-[#6F963F] group-hover:text-white md:size-11">
                      <MapPin size={17} strokeWidth={2} className="md:h-[19px] md:w-[19px]" aria-hidden="true" />
                    </div>
                    <div className="pt-1">
                      <p className="text-[10px] font-bold uppercase tracking-[1.2px] text-[#101620]/55 md:text-[11px] md:tracking-[1.3px]">
                        Location
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#101620] md:text-base">
                        Bannu, Pakistan
                      </p>
                    </div>
                  </motion.div>

                  {/* Email */}
                  <motion.div
                    whileHover={{ x: 4 }}
                    className="group flex items-start gap-3 md:gap-4"
                  >
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#6F963F]/15 text-[#4F7130] transition group-hover:bg-[#6F963F] group-hover:text-white md:size-11">
                      <Mail size={17} strokeWidth={2} className="md:h-[19px] md:w-[19px]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1 pt-1">
                      <p className="text-[10px] font-bold uppercase tracking-[1.2px] text-[#101620]/55 md:text-[11px] md:tracking-[1.3px]">
                        Email
                      </p>
                      <a
                        href="mailto:hello@smartsolarsolutions.demo"
                        className="mt-0.5 block break-all text-sm font-semibold text-[#101620] transition hover:text-[#4F7130] md:text-base"
                      >
                        hello@smartsolarsolutions.demo
                      </a>
                    </div>
                  </motion.div>

                  {/* Phone */}
                  <motion.div
                    whileHover={{ x: 4 }}
                    className="group flex items-start gap-3 md:gap-4"
                  >
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#6F963F]/15 text-[#4F7130] transition group-hover:bg-[#6F963F] group-hover:text-white md:size-11">
                      <Phone size={17} strokeWidth={2} className="md:h-[19px] md:w-[19px]" aria-hidden="true" />
                    </div>
                    <div className="pt-1">
                      <p className="text-[10px] font-bold uppercase tracking-[1.2px] text-[#101620]/55 md:text-[11px] md:tracking-[1.3px]">
                        Phone
                      </p>
                      <a
                        href="tel:+923000000000"
                        className="mt-0.5 block text-sm font-semibold text-[#101620] transition hover:text-[#4F7130] md:text-base"
                      >
                        +92 300 0000000
                      </a>
                    </div>
                  </motion.div>

                </div>
              </div>

              <div className="mt-6 h-px w-full bg-[#101620]/15 md:mt-8" />

              {/* Planner CTA */}
              <div className="mt-6 md:mt-8">
                <div className="inline-flex items-center gap-2">
                  <Sparkles size={11} className="text-[#4F7130] md:h-[12px] md:w-[12px]" strokeWidth={2.5} aria-hidden="true" />
                  <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#4F7130] md:text-[11px] md:tracking-[2px]">
                    Not sure yet?
                  </p>
                </div>

                <p className="mt-2.5 max-w-sm text-sm leading-6 text-[#101620]/75 md:mt-3 md:text-base md:leading-7">
                  Get an estimated system size, panel count, inverter,
                  and cost based on your own appliances.
                </p>

                <Link
                  to="/plan"
                  className="group mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#101620] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#101620]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4F7130] hover:shadow-xl hover:shadow-[#4F7130]/30 md:mt-5 md:px-6 md:py-3.5"
                >
                  Open Solar Planner
                  <span className="flex size-5 items-center justify-center rounded-full bg-white/15 md:size-6">
                    <ArrowRight
                      size={12}
                      strokeWidth={3}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 md:h-[13px] md:w-[13px]"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </div>

            </motion.div>

            {/* RIGHT — Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex"
            >
              <div className="relative w-full overflow-hidden rounded-2xl border-2 border-[#6F963F]/30 bg-white p-5 shadow-2xl shadow-[#6F963F]/10 md:rounded-3xl md:p-9">

                {/* Decorative top gradient */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#8DB65A] to-transparent" />

                {/* Decorative circle */}
                <div className="pointer-events-none absolute -right-20 -top-20 size-40 rounded-full bg-[#8DB65A]/10 blur-2xl" />

                {/* HEADER */}
                <div className="relative flex items-start justify-between gap-4 border-b border-[#101620]/10 pb-5 md:pb-6">
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-[#6F963F]/40 bg-[#6F963F]/10 px-2.5 py-1 md:gap-2 md:px-3">
                      <span className="relative flex size-1.5">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#8DB65A] opacity-75" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-[#8DB65A]" />
                      </span>
                      <p className="text-[9px] font-bold tracking-[1.5px] text-[#4F7130] md:tracking-[2px]">
                        PROJECT INQUIRY
                      </p>
                    </div>
                    <h3 className="mt-3 font-serif text-lg text-[#101620] md:text-2xl">
                      Send us a message
                    </h3>
                  </div>

                  <span className="hidden items-center gap-1.5 rounded-full border border-[#d9534f]/30 bg-[#d9534f]/8 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[1.2px] text-[#d9534f] sm:flex">
                    <span>*</span> Required
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="relative mt-6 space-y-5 md:mt-7 md:space-y-6" noValidate>

                  <FormField
                    label="Your name"
                    required
                    error={errors.name}
                    shake={shakeField === "name"}
                  >
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      placeholder="e.g. Muhammad Alyan"
                      disabled={status !== "idle"}
                      className={inputClass(!!errors.name)}
                    />
                  </FormField>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">

                    <FormField
                      label="Email address"
                      required
                      error={errors.email}
                      shake={shakeField === "email"}
                    >
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder="you@example.com"
                        disabled={status !== "idle"}
                        className={inputClass(!!errors.email)}
                      />
                    </FormField>

                    <FormField
                      label="Phone number"
                      required
                      error={errors.phone}
                      shake={shakeField === "phone"}
                    >
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        placeholder="+92 300 0000000"
                        disabled={status !== "idle"}
                        className={inputClass(!!errors.phone)}
                      />
                    </FormField>

                  </div>

                  <FormField
                    label="Your message"
                    required
                    error={errors.message}
                    shake={shakeField === "message"}
                  >
                    <textarea
                      rows="4"
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      placeholder="Tell us about your property, energy needs, or the type of system you're considering..."
                      disabled={status !== "idle"}
                      className={`${inputClass(!!errors.message)} resize-none leading-6`}
                    />
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-[10px] text-[#101620]/45 md:text-[11px]">
                        Minimum 10 characters
                      </span>
                      <span className="text-[10px] font-bold text-[#4F7130] md:text-[11px]">
                        {formData.message.length} / 500
                      </span>
                    </div>
                  </FormField>

                  <div className="border-t border-[#101620]/10 pt-5 md:pt-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                      <p className="max-w-[180px] text-[10px] leading-5 text-[#101620]/55 md:text-[11px]">
                        We'll use your information only to understand your
                        requirements.
                      </p>

                      {/* Button */}
                      <motion.button
                        type="submit"
                        disabled={status !== "idle"}
                        whileTap={status === "idle" ? { scale: 0.97 } : {}}
                        className={`group relative inline-flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full px-5 text-sm font-bold shadow-lg transition-all duration-300 sm:w-[200px] md:px-6 ${
                          status === "success"
                            ? "bg-[#6F963F] text-white shadow-[#6F963F]/40"
                            : status === "sending"
                              ? "cursor-wait bg-[#101620] text-white shadow-[#101620]/30"
                              : "bg-[#101620] text-white shadow-[#101620]/20 hover:-translate-y-0.5 hover:bg-[#4F7130] hover:shadow-xl hover:shadow-[#4F7130]/30"
                        }`}
                      >
                        {status === "sending" && (
                          <svg
                            className="absolute inset-0 size-full -rotate-90"
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                          >
                            <circle
                              cx="50"
                              cy="50"
                              r="48"
                              fill="none"
                              stroke="rgba(141, 182, 90, 0.2)"
                              strokeWidth="2"
                            />
                            <motion.circle
                              cx="50"
                              cy="50"
                              r="48"
                              fill="none"
                              stroke="#8DB65A"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeDasharray="301.59"
                              initial={{ strokeDashoffset: 301.59 }}
                              animate={{ strokeDashoffset: 0 }}
                              transition={{ duration: 2.5, ease: "linear" }}
                            />
                          </svg>
                        )}

                        <span className="relative z-10 flex items-center gap-2">
                          <AnimatePresence mode="wait">

                            {status === "idle" && (
                              <motion.span
                                key="idle"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{ duration: 0.25 }}
                                className="inline-flex items-center gap-2"
                              >
                                Send message
                                <span className="flex size-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5">
                                  <ArrowRight size={13} strokeWidth={3} aria-hidden="true" />
                                </span>
                              </motion.span>
                            )}

                            {status === "sending" && (
                              <motion.span
                                key="sending"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{ duration: 0.25 }}
                                className="inline-flex items-center gap-2.5"
                              >
                                <motion.span
                                  animate={{ rotate: 360 }}
                                  transition={{
                                    duration: 1,
                                    repeat: Infinity,
                                    ease: "linear",
                                  }}
                                  className="flex size-4 items-center justify-center rounded-full border-2 border-white/25 border-t-white"
                                />
                                Sending...
                              </motion.span>
                            )}

                            {status === "success" && (
                              <motion.span
                                key="success"
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{
                                  duration: 0.4,
                                  type: "spring",
                                  stiffness: 250,
                                  damping: 15,
                                }}
                                className="inline-flex items-center gap-2"
                              >
                                <motion.span
                                  initial={{ scale: 0, rotate: -180 }}
                                  animate={{ scale: 1, rotate: 0 }}
                                  transition={{
                                    duration: 0.5,
                                    delay: 0.1,
                                    type: "spring",
                                    stiffness: 200,
                                  }}
                                  className="flex size-6 items-center justify-center rounded-full bg-white text-[#4F7130]"
                                >
                                  <Check size={14} strokeWidth={3.5} aria-hidden="true" />
                                </motion.span>
                                Message sent
                              </motion.span>
                            )}

                          </AnimatePresence>
                        </span>

                        {status === "success" && (
                          <motion.span
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: [0, 0.4, 0], scale: [0.8, 1.2, 1.4] }}
                            transition={{ duration: 1.2 }}
                            className="pointer-events-none absolute inset-0 rounded-full bg-white/30"
                          />
                        )}

                      </motion.button>

                    </div>
                  </div>

                </form>

              </div>
            </motion.div>

          </div>

          {/* SUCCESS MESSAGE */}
          <AnimatePresence>
            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, y: 10, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -10, height: 0 }}
                transition={{ duration: 0.4 }}
                className="mt-6 overflow-hidden"
              >
                <div className="relative flex items-start gap-3 overflow-hidden rounded-2xl border-2 border-[#6F963F]/40 bg-gradient-to-br from-[#6F963F]/12 via-white to-[#6F963F]/8 p-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.4, type: "spring", delay: 0.1 }}
                    className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#6F963F] text-white shadow-lg shadow-[#6F963F]/30"
                  >
                    <Check size={18} strokeWidth={3} aria-hidden="true" />
                  </motion.div>
                  <div>
                    <p className="text-sm font-bold text-[#101620]">
                      Thanks, we've received your message.
                    </p>
                    <p className="mt-0.5 text-xs text-[#101620]/65">
                      Our team will get back to you within 24 hours.
                    </p>
                  </div>

                  <div className="pointer-events-none absolute -right-4 -top-4 size-16 rounded-full bg-[#8DB65A]/10 blur-xl" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

      <Footer />
    </main>
  );
}

// =========================================================
// FORM FIELD WRAPPER
// =========================================================

function FormField({ label, required, error, shake, children }) {
  return (
    <div className={shake ? "animate-shake" : ""}>
      <label className="mb-2 flex items-center gap-2 text-xs font-bold text-[#101620] md:text-sm">
        {label} {required && <span className="text-[#d9534f]">*</span>}
      </label>

      {children}

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="mt-2 flex items-center gap-1.5 text-xs font-bold text-[#d9534f]">
              <AlertCircle size={13} strokeWidth={2.5} aria-hidden="true" />
              {error}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// =========================================================
// INPUT CLASS
// =========================================================

function inputClass(hasError) {
  return `w-full rounded-xl border bg-[#F7F8F4] px-4 py-3.5 text-sm font-medium text-[#101620] outline-none transition-all duration-200 placeholder:text-[#101620]/40 focus:bg-white ${
    hasError
      ? "border-[#d9534f] focus:border-[#d9534f] focus:ring-4 focus:ring-[#d9534f]/8"
      : "border-[#101620]/15 focus:border-[#6F963F] focus:ring-4 focus:ring-[#6F963F]/8"
  }`;
}

export default Contact;