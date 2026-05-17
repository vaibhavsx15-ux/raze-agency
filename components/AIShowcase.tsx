"use client";

import { motion } from "framer-motion";
import { 
  MessageSquare, Cpu, Database, PhoneCall, 
  Calendar, Zap, Activity, BarChart3, 
  Layers, Search
} from "lucide-react";
import { useEffect, useState, useMemo, memo } from "react";

const WorkflowNode = memo(({ node, nIdx, mounted, particleData }: any) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ delay: nIdx * 0.05, duration: 0.5 }}
    className="flex flex-col items-center gap-6 group"
  >
    <div className="relative w-full aspect-square md:aspect-auto md:h-24 flex items-center justify-center">
      <div className="absolute inset-0 bg-white/[0.02] border border-white/5 rounded-2xl group-hover:bg-brand-red/5 group-hover:border-brand-red/30 transition-all duration-700 backdrop-blur-xl shadow-2xl overflow-hidden">
         <motion.div 
           animate={{ y: ["-100%", "100%"] }}
           transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
           className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-red/5 to-transparent opacity-0 group-hover:opacity-100"
         />
         {mounted && particleData && (
           <div className="absolute inset-0 overflow-hidden opacity-20">
              {particleData.map((p: any, i: number) => (
                <motion.div
                  key={i}
                  animate={{ 
                    y: [0, 100],
                    opacity: [0, 1, 0]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                  className="w-0.5 h-4 bg-brand-red absolute"
                  style={{ left: `${20 + i * 30}%`, transform: `translateX(${p.x}px)` }}
                />
              ))}
           </div>
         )}
      </div>

      <div className="relative z-10 transition-transform duration-500 group-hover:scale-110">
        {node.icon}
      </div>

      <div className="absolute top-3 right-3 flex items-center gap-1.5">
         <motion.div 
           animate={{ opacity: [0.3, 1, 0.3] }}
           transition={{ duration: 2, repeat: Infinity }}
           className={`w-1.5 h-1.5 rounded-full ${node.status === 'processing' ? 'bg-brand-red shadow-[0_0_10px_rgba(193,18,31,0.8)]' : 'bg-white/20'}`} 
         />
      </div>
    </div>

    <div className="text-center">
      <p className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold group-hover:text-white/80 transition-colors mb-1">{node.label}</p>
      <div className="flex justify-center">
         <div className="h-0.5 w-4 bg-brand-red/20 group-hover:w-8 group-hover:bg-brand-red/50 transition-all duration-500" />
      </div>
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
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(193,18,31,0.2)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-24 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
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
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.15);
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

  const particleData = useMemo(() => {
    if (!mounted) return [];
    return workflow.nodes.map(() => 
      [...Array(3)].map(() => ({ x: Math.random() * 20 - 10 }))
    );
  }, [mounted]);

  const ambientParticles = useMemo(() => {
    if (!mounted) return [];
    return [...Array(10)].map((_, i) => ({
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
          <div className="w-12 h-[1px] bg-brand-red" />
          <h4 className="text-2xl md:text-3xl font-bold font-space uppercase tracking-tight text-white">
            {workflow.title}
          </h4>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-[48px] left-0 w-full h-[2px] bg-white/[0.03] z-0">
             <motion.div 
               animate={{ x: ["0%", "100%"] }}
               transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
               className="w-40 h-full bg-gradient-to-r from-transparent via-brand-red/40 to-transparent"
             />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6 md:gap-4 relative z-10">
            {workflow.nodes.map((node, nIdx) => (
              <WorkflowNode 
                key={node.label} 
                node={node} 
                nIdx={nIdx} 
                mounted={mounted} 
                particleData={particleData[nIdx]} 
              />
            ))}
          </div>

          {mounted && (
            <div className="absolute inset-0 pointer-events-none z-0">
               {ambientParticles.map((p) => (
                 <motion.div
                   key={p.id}
                   animate={{
                     y: [0, -30, 0],
                     opacity: [0, 0.3, 0],
                   }}
                   transition={{
                     duration: 6,
                     repeat: Infinity,
                     delay: p.delay,
                   }}
                   className="absolute w-1 h-1 bg-brand-red rounded-full blur-[2px]"
                   style={{ left: `${p.left}%`, top: `${p.top}%`, willChange: "transform, opacity" }}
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
    return [...Array(40)].map((_, i) => ({
      id: i,
      height: Math.random() * 50 + 10,
      duration: 1 + Math.random()
    }));
  }, [mounted]);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-16">
        <div className="w-12 h-[1px] bg-brand-red" />
        <h4 className="text-2xl md:text-3xl font-bold font-space uppercase tracking-tight text-white">
          AI Voice Infrastructure
        </h4>
      </div>

      <div className="min-h-[400px] flex items-center justify-center p-8 md:p-20 glass rounded-[4rem] border border-white/5 relative overflow-hidden group">
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.1, 0.15, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-[600px] h-[600px] rounded-full bg-brand-red/10 blur-[100px] pointer-events-none"
        />

        <div className="text-center relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-12"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border border-brand-red/20 flex items-center justify-center mx-auto mb-10 relative">
              <Activity className="w-8 h-8 text-brand-red" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-t border-brand-red/40 rounded-full"
              />
            </div>
            <h4 className="text-3xl md:text-6xl font-bold font-space uppercase mb-6 tracking-tighter">
              Next-Gen <br /><span className="text-brand-red">Neural Audio</span>
            </h4>
            <p className="text-white/40 text-xs md:text-base uppercase tracking-[0.3em] font-medium max-w-2xl mx-auto">
              Advanced conversational voice systems currently in deployment phase.
            </p>
          </motion.div>

          <div className="flex items-center justify-center gap-1.5 h-16 mb-16 px-4">
            {mounted && bars.map((bar) => (
              <motion.div
                key={bar.id}
                animate={{ height: [10, bar.height, 10] }}
                transition={{
                  duration: bar.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-[2px] bg-brand-red/40 rounded-full"
                style={{ willChange: "height" }}
              />
            ))}
          </div>

          <div className="inline-block px-10 py-4 bg-white/[0.03] border border-white/10 rounded-full backdrop-blur-xl hover:bg-white/[0.05] transition-colors cursor-default">
             <span className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-white/60 font-black">Coming Soon</span>
          </div>
        </div>

        <div className="absolute inset-0 bg-[linear-gradient(transparent,rgba(193,18,31,0.03)_50%,transparent)] opacity-20 pointer-events-none" />
      </div>
    </div>
  );
}
