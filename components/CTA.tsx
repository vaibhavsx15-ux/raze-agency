"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 p-12 md:p-24 rounded-[3rem] glass overflow-hidden text-center flex flex-col items-center justify-center red-glow"
        >
          {/* Background Decorative Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-red/20 via-transparent to-white/5 pointer-events-none" />
          
          <h2 className="text-4xl md:text-7xl font-bold font-space uppercase mb-8 relative z-10 leading-none">
            Ready To <span className="text-gradient">Scale</span> <br /> With AI?
          </h2>
          
          <p className="text-white/60 text-lg md:text-xl max-w-2xl mb-12 relative z-10 font-space uppercase tracking-widest">
            We build automation systems and premium media
            experiences for modern businesses.
          </p>

          <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
            <button className="px-12 py-5 bg-white text-black font-bold uppercase tracking-[0.2em] text-sm hover:bg-brand-red hover:text-white transition-all duration-300">
              Start Project
            </button>
            <button className="px-12 py-5 border border-white/20 text-white font-bold uppercase tracking-[0.2em] text-sm hover:bg-white hover:text-black transition-all duration-300">
              Book Discovery Call
            </button>
          </div>

          {/* Animated Glow in background */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-red/10 blur-[100px] rounded-full pointer-events-none"
          />
        </motion.div>
      </div>

      {/* Decorative Particles-like elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-20 left-[10%] w-2 h-2 bg-white rounded-full blur-[1px]" />
        <div className="absolute bottom-40 right-[15%] w-3 h-3 bg-brand-red rounded-full blur-[2px]" />
        <div className="absolute top-1/2 left-[5%] w-1 h-1 bg-white rounded-full" />
      </div>
    </section>
  );
}
