import { ArrowRight, Menu, X, BookOpen } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Nave({ lightPage = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Solutions", path: "/solutions" },
    { name: "Projects", path: "/projects" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isLight = scrolled || lightPage;

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return (
      location.pathname === path || location.pathname.startsWith(path + "/")
    );
  };

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isLight
          ? "bg-[#F7F8F4]/95 text-[#101620] shadow-sm shadow-[#101620]/5 backdrop-blur-md"
          : "text-white backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-4 py-3 md:gap-4 md:px-8 md:py-3.5">
        {/* LOGO */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2 transition-transform duration-300 hover:scale-[1.02]"
          aria-label="Smart Solar Solutions — Home"
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="md:h-12 md:w-12"
            aria-hidden="true"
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

          <div className="text-sm font-bold leading-[1.05] tracking-wide md:text-xl">
            Smart Solar
            <br />
            <span className="text-[8px] font-bold tracking-[4px] text-[#6F963F] md:text-[11px] md:tracking-[7px]">
              SOLUTIONS
            </span>
          </div>
        </Link>

        {/* DESKTOP NAV LINKS */}
        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`group relative flex min-h-[44px] items-center py-2 text-sm font-semibold transition-colors duration-300 ${
                  active ? "text-[#6F963F]" : "hover:text-[#6F963F]"
                }`}
              >
                {item.name}
                <span
                  className={`absolute bottom-0 left-0 h-0.5 rounded-full bg-[#6F963F] transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* DESKTOP BUTTONS */}
        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            to="/SolarGuide"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-[#6F963F]/50 bg-transparent px-4 py-2.5 text-xs font-bold tracking-wide text-[#6F963F] transition-all duration-300 hover:border-[#6F963F] hover:bg-[#6F963F] hover:text-white"
          >
            <BookOpen
              className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
            Solar Guide
          </Link>

          <Link
            to="/plan"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#8DB65A] px-4 py-2.5 text-xs font-bold tracking-wide text-[#020912] shadow-md shadow-[#8DB65A]/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6F963F] hover:text-white hover:shadow-lg hover:shadow-[#6F963F]/40"
          >
            Plan My Solar
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
              strokeWidth={2.5}
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-3 transition-colors duration-300 md:hidden ${
            isLight
              ? "text-[#101620] hover:bg-[#101620]/5"
              : "text-white hover:bg-white/10"
          }`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? (
            <X className="size-6" strokeWidth={2.5} aria-hidden="true" />
          ) : (
            <Menu className="size-6" strokeWidth={2.5} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* MOBILE MENU (CSS Only) */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t transition-all duration-300 ease-in-out md:hidden ${
          menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0 border-transparent"
        } ${
          isLight
            ? "border-[#101620]/10 bg-[#F7F8F4]"
            : "border-white/10 bg-[#071225]/95 backdrop-blur-md"
        }`}
      >
        <div className="flex flex-col items-stretch px-4 py-4">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-[48px] items-center justify-between border-b py-4 text-base font-semibold transition-colors duration-200 ${
                  isLight
                    ? "border-[#101620]/10 text-[#101620] hover:text-[#6F963F]"
                    : "border-white/10 text-white hover:text-[#8DB65A]"
                } ${active ? "text-[#6F963F]" : ""}`}
              >
                {item.name}
                {active && (
                  <span className="size-1.5 rounded-full bg-[#6F963F]" aria-hidden="true" />
                )}
              </Link>
            );
          })}

          <div className="mt-4 flex flex-col gap-3">
            <Link
              to="/SolarGuide"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-[#6F963F] bg-transparent px-5 py-3.5 text-sm font-bold text-[#6F963F] transition-all duration-300 hover:bg-[#6F963F] hover:text-white"
            >
              <BookOpen className="size-4" aria-hidden="true" />
              Solar Guide
            </Link>

            <Link
              to="/plan"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#8DB65A] px-5 py-3.5 text-sm font-bold text-[#020912] shadow-lg shadow-[#8DB65A]/25 transition-all duration-300 hover:bg-[#6F963F] hover:text-white"
            >
              Plan My Solar
              <ArrowRight className="size-4" strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Nave;