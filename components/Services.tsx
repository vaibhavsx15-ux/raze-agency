"use client";

import { motion } from "framer-motion";
import { Cpu, MessageSquare, Mic, Video, Camera } from "lucide-react";

const services = [
  {
    id: 1,
    title: "AI Automations",
    description: "Automate repetitive business workflows using intelligent AI systems.",
    icon: <Cpu className="w-8 h-8" />,
  },
  {
    id: 2,
    title: "AI Chatbots",
    description: "Custom AI chatbots for websites, Instagram, WhatsApp, and support systems.",
    icon: <MessageSquare className="w-8 h-8" />,
  },
  {
    id: 3,
    title: "AI Voice Agents",
    description: "Human-like AI calling agents and voice assistants for businesses.",
    icon: <Mic className="w-8 h-8" />,
  },
  {
    id: 4,
    title: "UGC Videos",
    description: "High-converting AI-assisted UGC content for brands and ads.",
    icon: <Video className="w-8 h-8" />,
  },
  {
    id: 5,
    title: "Cinematic Visuals",
    description: "Premium cinematic visuals for modern digital branding.",
    icon: <Camera className="w-8 h-8" />,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-sm uppercase tracking-[0.5em] text-brand-red mb-4">Services</h2>
          <h3 className="text-4xl md:text-6xl font-bold font-space max-w-2xl">
            Empowering Your Business With <span className="text-white/40">Next-Gen AI.</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative p-8 glass rounded-2xl transition-all duration-500 hover:red-glow overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-red to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="mb-8 p-4 w-fit rounded-xl bg-white/5 text-white group-hover:bg-brand-red group-hover:text-white transition-colors duration-500">
                {service.icon}
              </div>

              <h4 className="text-xl font-bold font-space mb-4 uppercase tracking-wider">
                {service.title}
              </h4>
              <p className="text-white/60 leading-relaxed text-sm">
                {service.description}
              </p>

              <div className="mt-8 flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-white/40 group-hover:text-white transition-colors">
                Explore Service
                <div className="w-8 h-[1px] bg-white/20 group-hover:w-12 group-hover:bg-white transition-all duration-500" />
              </div>

              {/* Decorative Gradient */}
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-brand-red/10 rounded-full blur-3xl pointer-events-none group-hover:bg-brand-red/20 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
