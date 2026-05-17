"use client";

import { X, Sparkles } from "lucide-react";

interface ChatHeaderProps {
  onClose: () => void;
}

export default function ChatHeader({ onClose }: ChatHeaderProps) {
  return (
    <div className="p-5 border-b border-white/5 bg-white/[0.02] flex items-center justify-between backdrop-blur-md">
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-brand-red flex items-center justify-center shadow-[0_0_20px_rgba(193,18,31,0.2)]">
            <span className="font-space font-black text-[11px] uppercase text-white tracking-tighter">RA</span>
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-[#050505] rounded-full" />
        </div>
        <div>
          <h4 className="text-sm font-bold font-space uppercase tracking-tight flex items-center gap-2 text-white">
            RAZE AI <Sparkles className="w-2.5 h-2.5 text-brand-red" />
          </h4>
          <span className="text-[9px] text-white/30 uppercase tracking-[0.15em] font-medium">Autonomous Intelligence</span>
        </div>
      </div>
      <button 
        onClick={onClose}
        className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/5 transition-colors group"
      >
        <X className="w-4 h-4 text-white/20 group-hover:text-white transition-colors" />
      </button>
    </div>
  );
}
