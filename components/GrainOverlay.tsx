"use client";

export default function GrainOverlay() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.03]">
      <svg className="w-full h-full">
        <filter id="grainy">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grainy)" />
      </svg>
    </div>
  );
}
