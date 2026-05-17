"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const stats = [
  { label: "Successful Projects", value: 150, suffix: "+" },
  { label: "AI Systems Built", value: 45, suffix: "" },
  { label: "Client Satisfaction", value: 99, suffix: "%" },
  { label: "Efficiency Gained", value: 80, suffix: "%" },
];

const reasons = [
  { title: "Fast Delivery", icon: "⚡" },
  { title: "AI Powered Systems", icon: "🤖" },
  { title: "Premium Visual Quality", icon: "🎬" },
  { title: "Automation Expertise", icon: "⚙️" },
  { title: "Modern Branding Strategy", icon: "🎯" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      let startTimestamp: number | null = null;

      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        setCount(Math.floor(progress * (end - start) + start));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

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
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 glass rounded-2xl flex flex-col justify-center items-center text-center group hover:red-glow transition-all duration-500"
              >
                <div className="text-4xl md:text-6xl font-bold font-space text-white mb-2">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-[10px] uppercase tracking-widest text-white/40 group-hover:text-white/70 transition-colors">
                  {stat.label}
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
