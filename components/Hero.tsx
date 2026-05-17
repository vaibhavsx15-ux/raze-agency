"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (glowRef.current) {
        glowRef.current.style.setProperty("--x", `${e.clientX}px`);
        glowRef.current.style.setProperty("--y", `${e.clientY}px`);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-32"
    >
      {/* Dynamic Background Glow - Optimized with CSS variables */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-1000 opacity-100"
        style={{
          background: `radial-gradient(circle 600px at var(--x, 50%) var(--y, 50%), rgba(193, 18, 31, 0.08), transparent 80%)`,
          willChange: "background",
        }}
      />

      <motion.div
        style={{ y: y1, opacity }}
        className="container mx-auto px-6 relative z-10 flex flex-col items-center justify-center flex-1"
      >
        <div className="relative w-fit translate-y-[-10%] md:translate-y-[-15%]">
          {/* WE ARE */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute -top-3 md:-top-5 left-0"
          >
            <p className="text-[10px] md:text-xs uppercase tracking-[0.6em] text-white/40">
              WE ARE
            </p>
          </motion.div>

          {/* RAZE - Massive Title */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-[20vw] md:text-[22vw] font-bold leading-[0.9] tracking-tighter font-space overflow-visible flex items-center"
          >
            <motion.span
              initial={{ y: "15%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              className="flex"
              style={{ willChange: "transform, opacity" }}
            >
              <span className="text-white">RA</span>
              <span className="text-brand-red">ZE</span>
            </motion.span>
          </motion.h1>

          {/* TAGLINE */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="absolute -bottom-3 md:-bottom-5 -right-6 md:-right-12"
          >
            <p className="text-[10px] md:text-xs uppercase tracking-[0.6em] text-white/40 font-space whitespace-nowrap">
              AI AUTONOMOUS AGENCY
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-white/30">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/30 to-transparent" />
      </motion.div>

      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-red/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-white/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
}
