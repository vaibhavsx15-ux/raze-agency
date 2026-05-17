"use client";

import { motion } from "framer-motion";
import { Cpu, MessageSquare, Mic, Video, Camera } from "lucide-react";
import { memo } from "react";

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

const ServiceCard = memo(({ service, index }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.4, delay: index * 0.05 }}
    whileHover={{ y: -5 }}
    className="group relative p-8 glass rounded-2xl transition-all duration-500 overflow-hidden"
    style={{ willChange: "transform" }}
  >
    <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-brand-red/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    
    <div className="mb-8 p-4 w-fit rounded-xl bg-white/5 text-white/80 group-hover:bg-brand-red group-hover:text-white transition-colors duration-500">
      {service.icon}
    </div>

    <h4 className="text-xl font-bold font-space mb-4 uppercase tracking-wider text-white/90">
      {service.title}
    </h4>
    <p className="text-white/40 leading-relaxed text-sm">
      {service.description}
    </p>

    {/* Decorative Gradient - Simplified */}
    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-brand-red/[0.03] rounded-full blur-2xl pointer-events-none group-hover:bg-brand-red/[0.08] transition-all duration-500" />
  </motion.div>
));

ServiceCard.displayName = "ServiceCard";

export default function Services() {
  return (
    <section id="services" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-sm uppercase tracking-[0.5em] text-brand-red font-semibold mb-4">Services</h2>
          <h3 className="text-4xl md:text-6xl font-bold font-space max-w-2xl text-white/90">
            Empowering Your Business With <span className="text-white/30 font-light">Next-Gen AI.</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard 
              key={service.id} 
              service={service} 
              index={index} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}
