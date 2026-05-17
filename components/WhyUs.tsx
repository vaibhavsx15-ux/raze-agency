"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const impactCards = [
  { value: "3X", label: "Faster Workflow", subtext: "Modern AI Workflows" },
  { value: "24/7", label: "AI Automation", subtext: "Built For Growth" },
  { value: "Instant", label: "Lead Response", subtext: "Faster Interaction" },
  { value: "Scalable", label: "AI Systems", subtext: "Business Automation" },
];

const reasons = [
  { title: "Fast Delivery", icon: "⚡" },
  { title: "AI Powered Systems", icon: "🤖" },
  { title: "Premium Visual Quality", icon: "🎬" },
  { title: "Automation Expertise", icon: "⚙️" },
  { title: "Modern Branding Strategy", icon: "🎯" },
];

export default function WhyUs() {
  return (
    <section className="py-32 relative overflow-hidden bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm uppercase tracking-[0.5em] text-white/50 mb-4">Why RA<span className="text-brand-red">ZE</span></h2>
            <h3 className="text-4xl md:text-6xl font-bold font-space mb-8 uppercase leading-tight">
              We Build The <span className="text-white/30">Future</span> Of Digital Automation.
            </h3>
            <p className="text-white/50 text-lg mb-12 max-w-lg">
              Combining cutting-edge AI technology with premium cinematic visuals to scale your business into the next era.
            </p>

            <div className="space-y-6">
              {reasons.map((reason, index) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-brand-red group-hover:border-brand-red transition-all duration-500">
                    <span className="text-xl">{reason.icon}</span>
                  </div>
                  <span className="text-lg font-space uppercase tracking-widest text-white/70 group-hover:text-white transition-colors">
                    {reason.title}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-8">
            {impactCards.map((card, index) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 glass rounded-2xl flex flex-col justify-center items-center text-center group hover:red-glow transition-all duration-500 min-h-[220px]"
              >
                <div className="text-3xl md:text-5xl font-bold font-space text-white mb-2 uppercase">
                  {card.value}
                </div>
                <div className="text-[12px] font-bold uppercase tracking-widest text-white/70 group-hover:text-white transition-colors mb-3">
                  {card.label}
                </div>
                <div className="text-[9px] uppercase tracking-[0.3em] text-white/20 font-medium group-hover:text-white/40 transition-colors">
                  {card.subtext}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>


      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-red/5 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
}
