"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  animate,
  useInView,
} from "framer-motion";
import { Search, ChevronDown } from "lucide-react";

/* ─────────────────────── helpers ─────────────────────── */

/** Convert a year to Roman numerals */
function toRoman(num: number): string {
  const vals = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
  const syms = ["M","CM","D","CD","C","XC","L","XL","X","IX","V","IV","I"];
  let result = "";
  for (let i = 0; i < vals.length; i++) {
    while (num >= vals[i]) { result += syms[i]; num -= vals[i]; }
  }
  return result;
}

/** GMT clock string */
function useGMTClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-GB", { timeZone: "UTC", hour12: false }) +
          " GMT"
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/* ─────────────────── animated counter ─────────────────── */

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, target, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}



/* ─────────────────── film grain SVG ─────────────────── */

function FilmGrain() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-[0.14] pointer-events-none z-20 mix-blend-overlay">
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="4" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  );
}

/* ─────────────────────── HERO ─────────────────────── */

const HEADLINE_WORDS = ["Diarch", "Homes"];
const CITIES = ["Mumbai", "Delhi", "Bangalore", "Jaipur", "Patna"];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const gmtTime = useGMTClock();

  /* scroll-driven parallax */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const vignetteOpacity = useTransform(scrollYProgress, [0, 0.5], [0.6, 0.95]);

  return (
    <>
      <section
        ref={sectionRef}
        className="relative h-screen min-h-[700px] flex items-center overflow-hidden"
      >
        {/* ── BACKGROUND ─────────────────────────────────── */}
        {/* Ken-Burns animated image */}
        <motion.div
          className="absolute inset-0 z-0"
          style={{ y: imgY, scale: imgScale }}
        >
          <Image
            src="/hero-bg1.jpg"
            alt="Luxury cliffside villa at golden hour"
            fill
            priority
            className="object-cover"
            sizes="100vw"
            style={{ animation: "kenburns 25s ease-in-out infinite alternate" }}
          />
        </motion.div>

        {/* Matte dark wash — knocks image back for text legibility */}
        <div className="absolute inset-0 z-[1] bg-black/45" />

        {/* Desaturation layer */}
        <div className="absolute inset-0 z-[1] backdrop-saturate-[0.35]" />

        {/* Cinematic split-tone overlay (teal shadows / brass highlights) */}
        <motion.div
          className="absolute inset-0 z-[2]"
          style={{ opacity: vignetteOpacity }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a2e2e]/70 via-black/55 to-black/85" />
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#c9a84c]/[0.04] to-transparent" />
        </motion.div>

        {/* Radial vignette */}
        <div
          className="absolute inset-0 z-[3] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, transparent 25%, rgba(0,0,0,0.6) 100%)",
          }}
        />

        {/* Diagonal light sweep */}
        <div
          className="absolute inset-0 z-[4] pointer-events-none opacity-[0.06]"
          style={{
            background:
              "linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.08) 50%, transparent 60%)",
            animation: "lightsweep 8s ease-in-out infinite",
          }}
        />

        <FilmGrain />

        {/* ── TOP META BAR ────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-6 md:px-16 lg:px-24 py-5 text-[10px] md:text-[11px] tracking-[0.3em] uppercase text-white/40 font-mono"
        >
          <span className="hidden md:inline">{gmtTime}</span>
          <span className="font-mono">§ 01</span>
          <span className="hidden md:flex items-center gap-3">
            {CITIES.map((c, i) => (
              <span key={c}>
                {c}
                {i < CITIES.length - 1 && (
                  <span className="ml-3 text-white/20">·</span>
                )}
              </span>
            ))}
          </span>
        </motion.div>

        {/* ── CONTENT ─────────────────────────────────────── */}
        <motion.div
          className="relative z-30 max-w-7xl mx-auto px-6 md:px-16 lg:px-24 text-left text-white w-full"
          style={{ y: contentY, opacity: contentOpacity }}
        >
          {/* Eyebrow / establishment line */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="flex-1 h-[1px] bg-white/20" />
              <span className="inline-block font-mono text-[10px] md:text-[11px] tracking-[0.35em] uppercase text-white/50 whitespace-nowrap">
                Est. {toRoman(2014)} — REAL ESTATE DEVELOPERS
              </span>
              <div className="flex-1 h-[1px] bg-white/20" />
            </div>
          </motion.div>

          {/* Per-word staggered headline */}
          <h1 className="font-display text-[42px] md:text-6xl lg:text-[82px] font-normal leading-[1.05] mb-2 tracking-[-0.01em]">
            {HEADLINE_WORDS.map((word, i) => (
              <motion.span
                key={word}
                className="inline-block mr-[0.28em]"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.15 + i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {word}
              </motion.span>
            ))}
            <motion.span
              className="block italic font-normal text-[42px] md:text-6xl lg:text-[82px] text-[#E6D8C3]"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.15 + HEADLINE_WORDS.length * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              living redefined.
            </motion.span>
          </h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="font-questrial text-base md:text-lg text-white/55 max-w-2xl mb-12 font-light leading-relaxed"
          >
            A curated collection of landed estates, heritage townhouses, and architect-led
            residences — presented only to those we know by name.
          </motion.p>

          {/* ── GLASSMORPHISM SEARCH BAR ───────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <div className="relative flex flex-col sm:flex-row gap-0 bg-white/[0.07] backdrop-blur-xl backdrop-saturate-150 border border-white/[0.12] rounded-sm p-2 group/search">
              {/* Floating focus bar at bottom */}
              <div className="absolute bottom-0 left-[50%] -translate-x-1/2 h-[2px] w-0 group-focus-within/search:w-[92%] bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent transition-all duration-700" />

              {/* Select: Type */}
              <div className="relative flex-1 group/sel" data-cursor="hover">
                <label className="absolute top-1 left-4 text-[9px] font-mono tracking-[0.2em] uppercase text-white/30 transition-colors duration-300 group-focus-within/sel:text-[#c9a84c]/70">
                  Type
                </label>
                <select
                  className="w-full bg-transparent text-white text-sm pl-4 pr-8 pt-5 pb-2 outline-none appearance-none cursor-pointer"
                  defaultValue=""
                  onChange={(e) => {
                    if (e.target.value)
                      window.location.href = `/properties?type=${e.target.value}`;
                  }}
                >
                  <option value="" disabled className="text-black">
                    Property Type
                  </option>
                  <option value="villa" className="text-black">
                    Villa
                  </option>
                  <option value="apartment" className="text-black">
                    Apartment
                  </option>
                  <option value="house" className="text-black">
                    House
                  </option>
                  <option value="penthouse" className="text-black">
                    Penthouse
                  </option>
                  <option value="commercial" className="text-black">
                    Commercial
                  </option>
                  <option value="land" className="text-black">
                    Land
                  </option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30 transition-transform duration-300 group-focus-within/sel:rotate-180 group-focus-within/sel:text-[#c9a84c]/70" />
              </div>

              {/* CTA with ink-slide hover */}
              <Link
                href="/properties"
                className="relative overflow-hidden flex items-center justify-center gap-2 px-8 py-3 bg-[#c9a84c] text-white text-sm font-medium tracking-wide transition-all duration-300 group/cta"
                data-cursor="hover"
              >
                <span className="absolute inset-0 bg-[#1a1a1a] translate-x-[-101%] group-hover/cta:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                <Search className="relative z-10 w-4 h-4" />
                <span className="relative z-10">Search</span>
              </Link>
            </div>
          </motion.div>

          {/* ── ANIMATED STATS STRIP ───────────────────── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex items-center justify-start gap-10 md:gap-14 mt-16 text-white/55 text-sm"
          >
            {[
              { value: 500, suffix: "+", label: "Properties" },
              { value: 200, suffix: "+", label: "Happy Families" },
              { value: 15, suffix: "+", label: "Years Experience" },
              { value: 50, suffix: "+", label: "Expert Agents" },
            ].map(({ value, suffix, label }) => (
              <div key={label} className="text-left hidden sm:block">
                <p className="font-display text-2xl font-medium text-white">
                  <AnimatedCounter target={value} suffix={suffix} />
                </p>
                <p className="text-[10px] font-mono tracking-[0.15em] uppercase mt-1 text-white/40">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── SCROLL INDICATOR with progress dash ──────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 z-30"
        >
          <span className="text-[10px] font-mono tracking-[0.25em] uppercase">
            Scroll
          </span>
          {/* SVG progress line */}
          <svg width="2" height="40" className="overflow-visible">
            <line
              x1="1" y1="0" x2="1" y2="40"
              stroke="rgba(255,255,255,0.15)"
              strokeWidth="1"
            />
            <motion.line
              x1="1" y1="0" x2="1" y2="40"
              stroke="#c9a84c"
              strokeWidth="1.5"
              style={{ pathLength: useTransform(scrollYProgress, [0, 0.15], [0, 1]) }}
              strokeLinecap="round"
            />
          </svg>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
