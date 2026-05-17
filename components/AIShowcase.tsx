"use client";

import { motion } from "framer-motion";
import { 
  MessageSquare, Cpu, Database, PhoneCall, 
  Calendar, Zap, Activity, BarChart3, 
  Layers, Search
} from "lucide-react";
import { useEffect, useState, useMemo, memo } from "react";

const WorkflowNode = memo(({ node, nIdx }: any) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, margin: "-20px" }}
    transition={{ delay: nIdx * 0.03, duration: 0.4 }}
    className="flex flex-col items-center gap-6 group"
  >
    <div className="relative w-full aspect-square md:aspect-auto md:h-24 flex items-center justify-center">
      <div className="absolute inset-0 bg-white/[0.02] border border-white/5 rounded-2xl group-hover:bg-brand-red/[0.03] group-hover:border-brand-red/20 transition-all duration-500 shadow-xl overflow-hidden">
         {/* Simplified Scanning Effect - only on hover */}
         <motion.div 
           animate={{ y: ["-100%", "100%"] }}
           transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
           className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-red/5 to-transparent opacity-0 group-hover:opacity-100"
         />
      </div>

      <div className="relative z-10 transition-transform duration-500 group-hover:scale-105">
        {node.icon}
      </div>

      <div className="absolute top-3 right-3 flex items-center gap-1.5">
         <div className={`w-1.5 h-1.5 rounded-full ${node.status === 'processing' ? 'bg-brand-red/80' : 'bg-white/10'}`} />
      </div>
    </div>

    <div className="text-center">
      <p className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold group-hover:text-white/60 transition-colors mb-1">{node.label}</p>
    </div>
  </motion.div>
));

WorkflowNode.displayName = "WorkflowNode";

export default function AIShowcase() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section id="ai-systems" className="py-32 bg-[#050505] relative overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-24 text-center">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-[0.6em] text-brand-red font-semibold mb-4"
          >
            Neural Infrastructure
          </motion.h2>
          <h3 className="text-5xl md:text-8xl font-bold font-space uppercase leading-none tracking-tighter">
            Autonomous <br /><span className="text-white/10 outline-text">AI Systems</span>
          </h3>
        </div>

        <div className="space-y-40">
          <AIAutomationsSection mounted={mounted} />
          <AIVoiceAgentsSection mounted={mounted} />
        </div>
      </div>

      <style jsx>{`
        .outline-text {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.1);
          color: transparent;
        }
      `}</style>
    </section>
  );
}

function AIAutomationsSection({ mounted }: { mounted: boolean }) {
  const workflow = {
    title: "Omnichannel Acquisition System",
    nodes: [
      { label: "Instagram DM", icon: <MessageSquare className="w-5 h-5" />, status: "active" },
      { label: "AI Analysis", icon: <Search className="w-5 h-5 text-brand-red" />, status: "processing" },
      { label: "Qualification", icon: <Cpu className="w-5 h-5 text-brand-red" />, status: "processing" },
      { label: "CRM Sync", icon: <Database className="w-5 h-5" />, status: "syncing" },
      { label: "Segmentation", icon: <Layers className="w-5 h-5" />, status: "active" },
      { label: "WhatsApp Follow-Up", icon: <PhoneCall className="w-5 h-5" />, status: "active" },
      { label: "Booking", icon: <Calendar className="w-5 h-5" />, status: "active" },
      { label: "Analytics", icon: <BarChart3 className="w-5 h-5" />, status: "active" },
    ]
  };

  const ambientParticles = useMemo(() => {
    if (!mounted) return [];
    return [...Array(6)].map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 5
    }));
  }, [mounted]);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="relative">
        <div className="flex items-center gap-4 mb-16">
          <div className="w-12 h-[1px] bg-brand-red/50" />
          <h4 className="text-xl md:text-2xl font-bold font-space uppercase tracking-tight text-white/90">
            {workflow.title}
          </h4>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-[48px] left-0 w-full h-[1px] bg-white/[0.02] z-0">
             <motion.div 
               animate={{ x: ["-20%", "120%"] }}
               transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
               className="w-40 h-full bg-gradient-to-r from-transparent via-brand-red/20 to-transparent"
             />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6 md:gap-4 relative z-10">
            {workflow.nodes.map((node, nIdx) => (
              <WorkflowNode 
                key={node.label} 
                node={node} 
                nIdx={nIdx} 
              />
            ))}
          </div>

          {mounted && (
            <div className="absolute inset-0 pointer-events-none z-0">
               {ambientParticles.map((p) => (
                 <motion.div
                   key={p.id}
                   animate={{
                     y: [0, -20, 0],
                     opacity: [0, 0.2, 0],
                   }}
                   transition={{
                     duration: 8,
                     repeat: Infinity,
                     delay: p.delay,
                   }}
                   className="absolute w-1 h-1 bg-brand-red/30 rounded-full blur-[1px]"
                   style={{ left: `${p.left}%`, top: `${p.top}%`, willChange: "transform" }}
                 />
               ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AIVoiceAgentsSection({ mounted }: { mounted: boolean }) {
  const bars = useMemo(() => {
    if (!mounted) return [];
    // Reduced bar count for better performance
    return [...Array(25)].map((_, i) => ({
      id: i,
      height: Math.random() * 40 + 10,
      duration: 1.5 + Math.random()
    }));
  }, [mounted]);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-16">
        <div className="w-12 h-[1px] bg-brand-red/50" />
        <h4 className="text-xl md:text-2xl font-bold font-space uppercase tracking-tight text-white/90">
          AI Voice Infrastructure
        </h4>
      </div>

      <div className="min-h-[300px] flex items-center justify-center p-8 md:p-16 glass rounded-[3rem] border border-white/5 relative overflow-hidden group">
        <div className="text-center relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="mb-10"
          >
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-brand-red/10 flex items-center justify-center mx-auto mb-8">
              <Activity className="w-6 h-6 text-brand-red/70" />
            </div>
            <h4 className="text-3xl md:text-5xl font-bold font-space uppercase mb-4 tracking-tighter">
              Next-Gen <br /><span className="text-brand-red/80">Neural Audio</span>
            </h4>
            <p className="text-white/30 text-[10px] md:text-sm uppercase tracking-[0.2em] font-medium max-w-xl mx-auto">
              Advanced conversational voice systems in deployment.
            </p>
          </motion.div>

          <div className="flex items-center justify-center gap-2 h-12 mb-12 px-4">
            {mounted && bars.map((bar) => (
              <motion.div
                key={bar.id}
                animate={{ height: [5, bar.height, 5] }}
                transition={{
                  duration: bar.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-[2px] bg-brand-red/30 rounded-full"
                style={{ willChange: "height" }}
              />
            ))}
          </div>

          <div className="inline-block px-8 py-3 bg-white/[0.02] border border-white/5 rounded-full text-[9px] md:text-[10px] uppercase tracking-[0.4em] text-white/40 font-black cursor-default">
             Coming Soon
          </div>
        </div>
      </div>
    </div>
  );
}
