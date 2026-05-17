"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { memo } from "react";

const pricingPlans = [
  {
    name: "Starter",
    price: "Starting From ₹15K",
    description: "Perfect for businesses entering AI automation.",
    features: [
      "Basic AI Chatbot",
      "Lead Capture System",
      "1 Workflow Automation",
      "2 UGC Video Creatives",
      "Basic Setup & Deployment",
      "7 Days Support"
    ],
    highlight: false
  },
  {
    name: "Growth",
    price: "Starting From ₹35K",
    description: "Built for brands ready to scale with AI systems.",
    features: [
      "Advanced AI Chatbot",
      "Multi-Platform Automation",
      "AI Lead Qualification",
      "AI Voice Assistant",
      "5 UGC Video Creatives",
      "Cinematic Brand Visuals",
      "Analytics & Optimization",
      "Priority Support"
    ],
    highlight: true
  },
  {
    name: "Elite",
    price: "Custom Solution",
    description: "A complete AI-powered business growth system.",
    features: [
      "Custom AI Ecosystem",
      "Full Business Automation",
      "AI Voice Agent System",
      "Advanced Multi-Agent Workflows",
      "Premium Cinematic Media Production",
      "Unlimited Strategy Consultation",
      "Dedicated Optimization",
      "Custom Integrations",
      "Long-Term Scaling Support"
    ],
    highlight: false
  }
];

const PricingCard = memo(({ plan, index, scrollToContact }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.8, delay: index * 0.1 }}
    whileHover={{ y: -10 }}
    className={`relative p-8 md:p-10 rounded-[2.5rem] flex flex-col h-full transition-all duration-500 ${
      plan.highlight 
        ? "bg-white/[0.04] border-2 border-brand-red/50 shadow-[0_0_50px_rgba(193,18,31,0.1)] scale-[1.02] lg:scale-105 z-20" 
        : "bg-white/[0.02] border border-white/10 hover:border-white/20 z-10"
    } backdrop-blur-xl group`}
    style={{ willChange: "transform, box-shadow" }}
  >
    {plan.highlight && (
      <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-brand-red text-white text-[10px] uppercase font-bold tracking-[0.3em] px-6 py-2 rounded-full shadow-lg">
        Recommended
      </div>
    )}

    <div className="mb-8">
      <h4 className={`text-2xl font-bold font-space uppercase tracking-tight mb-3 ${plan.highlight ? "text-brand-red" : "text-white"}`}>
        {plan.name}
      </h4>
      <p className="text-white/40 text-sm font-light mb-6">
        {plan.description}
      </p>
      <div className={`text-xl font-bold font-space uppercase tracking-wider ${plan.highlight ? "text-white" : "text-white/80"}`}>
        {plan.price}
      </div>
    </div>

    <div className="flex-1 space-y-4 mb-10">
      {plan.features.map((feature: string) => (
        <div key={feature} className="flex items-start gap-3 group/item">
          <div className={`mt-1 flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center border ${plan.highlight ? "border-brand-red/40 bg-brand-red/10" : "border-white/10 bg-white/5"}`}>
            <Check className={`w-2.5 h-2.5 ${plan.highlight ? "text-brand-red" : "text-white/60"}`} />
          </div>
          <span className="text-xs text-white/60 group-hover/item:text-white transition-colors duration-300">
            {feature}
          </span>
        </div>
      ))}
    </div>

    <button
      onClick={scrollToContact}
      className={`w-full py-5 rounded-xl font-bold uppercase tracking-[0.2em] text-xs transition-all duration-500 ${
        plan.highlight 
          ? "bg-brand-red text-white hover:bg-white hover:text-black shadow-lg shadow-brand-red/20" 
          : "bg-white/5 text-white border border-white/10 hover:bg-white hover:text-black"
      }`}
    >
      Contact Us
    </button>
  </motion.div>
));

PricingCard.displayName = "PricingCard";

export default function Pricing() {
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-32 relative overflow-hidden bg-[#050505]">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-[0.5em] text-white/50 mb-4"
          >
            Strategic <span className="text-brand-red">Investment</span>
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold font-space uppercase leading-tight"
          >
            Pricing <span className="text-white/30">Architecture</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {pricingPlans.map((plan, index) => (
            <PricingCard 
              key={plan.name} 
              plan={plan} 
              index={index} 
              scrollToContact={scrollToContact} 
            />
          ))}
        </div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-red/[0.01] blur-[150px] rounded-full pointer-events-none" />
    </section>
  );
}
