"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PortfolioData, PortfolioAsset } from "@/lib/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface PortfolioProps {
  data: PortfolioData;
}

const categories = [
  { id: "ugc", label: "UGC Videos", description: "Authentic, high-converting social content crafted for engagement." },
  { id: "cinematic-vids", label: "Cinematic Videos", description: "Premium brand storytelling and immersive visual experiences." },
  { id: "photography", label: "Cinematic Photography", description: "High-end visual aesthetics captured with precision and art." },
];

export default function Portfolio({ data }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState("ugc");
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header Text Reveal
      gsap.from(".portfolio-header-reveal h3", {
        y: 100,
        opacity: 0,
        duration: 1.8,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".portfolio-header",
          start: "top 80%",
        },
      });

      // Background Ambient Pulse
      gsap.to(".portfolio-glow", {
        opacity: 0.8,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="portfolio" ref={sectionRef} className="py-32 bg-[#050505] relative overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="portfolio-glow absolute top-1/4 -right-1/4 w-[60%] h-[60%] bg-brand-red/10 blur-[150px] rounded-full pointer-events-none opacity-40 transition-colors duration-1000" />
      <div className="portfolio-glow absolute bottom-1/4 -left-1/4 w-[60%] h-[60%] bg-brand-red/5 blur-[150px] rounded-full pointer-events-none opacity-40 transition-colors duration-1000" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="portfolio-header mb-20 md:mb-32">
          <div className="overflow-hidden mb-8">
            <motion.h2 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "circOut" }}
              className="text-sm uppercase tracking-[0.6em] text-brand-red font-semibold"
            >
              Portfolio
            </motion.h2>
          </div>
          
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12">
            <div className="portfolio-header-reveal">
              <h3 className="text-6xl md:text-9xl font-bold font-space uppercase leading-[0.85] tracking-tighter">
                Curated <br /><span className="text-white/10 outline-text">Vision</span>
              </h3>
              <p className="mt-8 text-white/40 text-sm md:text-base max-w-lg leading-relaxed tracking-wide font-light">
                {categories.find(c => c.id === activeCategory)?.description}
              </p>
            </div>
            
            {/* Premium Category Navigation */}
            <div className="flex flex-wrap gap-3 md:gap-4 bg-white/[0.03] p-2 rounded-full border border-white/5 backdrop-blur-3xl shadow-2xl">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-8 md:px-10 py-4 rounded-full text-[10px] md:text-xs uppercase tracking-[0.25em] transition-all duration-700 relative group overflow-hidden ${
                    activeCategory === cat.id
                      ? "text-white"
                      : "text-white/30 hover:text-white/60"
                  }`}
                >
                  {activeCategory === cat.id && (
                    <motion.div
                      layoutId="nav-bg"
                      className="absolute inset-0 bg-brand-red shadow-[0_0_30px_rgba(193,18,31,0.4)]"
                      transition={{ type: "spring", bounce: 0.15, duration: 0.8 }}
                    />
                  )}
                  <span className="relative z-10 font-bold transition-transform duration-500 group-hover:scale-105 inline-block">
                    {cat.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, filter: "blur(10px)", scale: 0.98 }}
            animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
            exit={{ opacity: 0, filter: "blur(10px)", scale: 1.02 }}
            transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
          >
            {activeCategory === "ugc" && <UGCSection videos={data.ugcVideos} />}
            {activeCategory === "cinematic-vids" && <CinematicVideosSection videos={data.cinematicVideos} />}
            {activeCategory === "photography" && <PhotographySection photos={data.cinematicPhotos} />}
          </motion.div>
        </AnimatePresence>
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

function UGCSection({ videos }: { videos: PortfolioAsset[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
      {videos.map((video, index) => (
        <motion.div
          key={video.src}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
          className="group relative aspect-[9/16] bg-[#0A0A0A] rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-brand-red/40 transition-all duration-700 shadow-2xl"
        >
          <video
            src={video.src}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover scale-[1.02] group-hover:scale-115 transition-transform duration-[1.5s] ease-[0.16, 1, 0.3, 1]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-700" />
          
          {/* Animated Border Frame */}
          <div className="absolute inset-4 border border-white/0 group-hover:border-white/10 rounded-[2rem] transition-all duration-700 scale-95 group-hover:scale-100" />
          
          <div className="absolute bottom-8 left-8 right-8 overflow-hidden">
             <motion.div 
               className="translate-y-full group-hover:translate-y-0 transition-transform duration-700"
               transition={{ ease: [0.19, 1, 0.22, 1] }}
             >
               <div className="w-10 h-10 rounded-full bg-brand-red flex items-center justify-center shadow-2xl shadow-brand-red/40 mb-4 group-hover:rotate-[360deg] transition-transform duration-1000">
                 <div className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[8px] border-l-white border-b-[5px] border-b-transparent ml-1" />
               </div>
               <p className="text-[10px] uppercase tracking-[0.4em] text-white/80 font-bold">Dynamic Content</p>
             </motion.div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function CinematicVideosSection({ videos }: { videos: PortfolioAsset[] }) {
  return (
    <div className="space-y-24 md:space-y-48">
      {videos.map((video, index) => {
        const isFeatured = index === 0;
        return (
          <div key={video.src} className="relative group">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-150px" }}
              transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
              className={`relative overflow-hidden rounded-[3rem] md:rounded-[5rem] border border-white/10 bg-[#0A0A0A] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] ${
                isFeatured ? "aspect-[21/9]" : "aspect-video md:max-w-[85%] mx-auto"
              }`}
            >
              <video
                src={video.src}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3s] ease-out opacity-70 group-hover:opacity-100 transition-opacity duration-1000"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-1000" />
              
              <div className="absolute inset-0 flex flex-col justify-end p-10 md:p-20 lg:p-24">
                <div className="max-w-4xl">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="flex items-center gap-4 mb-6"
                  >
                    <div className="h-[1px] w-12 bg-brand-red" />
                    <span className="text-xs md:text-sm uppercase tracking-[0.8em] text-brand-red font-black">
                      Production 0{index + 1}
                    </span>
                  </motion.div>
                  
                  <div className="overflow-hidden">
                    <motion.h4 
                      initial={{ y: "100%" }}
                      whileInView={{ y: 0 }}
                      transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1], delay: 0.4 }}
                      className="text-4xl md:text-7xl lg:text-8xl font-bold font-space uppercase text-white leading-[0.9] tracking-tighter"
                    >
                      {isFeatured ? "Masterpiece <br />Edition" : "Cinematic <br />Mastery"}
                    </motion.h4>
                  </div>
                </div>
              </div>

              {/* Central Play Indicator */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className="w-28 h-28 rounded-full border border-white/10 backdrop-blur-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-1000 scale-50 group-hover:scale-100 shadow-2xl">
                    <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-white border-b-[12px] border-b-transparent ml-2 shadow-[0_0_20px_rgba(255,255,255,0.4)]" />
                 </div>
              </div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

function PhotographySection({ photos }: { photos: PortfolioAsset[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
      {photos.map((photo, index) => {
        const getGridConfig = (idx: number) => {
          const configs = [
            { col: "md:col-span-8", aspect: "aspect-[16/10]" },
            { col: "md:col-span-4", aspect: "aspect-[4/5]" },
            { col: "md:col-span-5", aspect: "aspect-square" },
            { col: "md:col-span-7", aspect: "aspect-[16/9]" },
            { col: "md:col-span-12", aspect: "aspect-[21/9]" },
            { col: "md:col-span-6", aspect: "aspect-[4/3]" },
            { col: "md:col-span-6", aspect: "aspect-[4/3]" },
          ];
          return configs[idx % configs.length];
        };

        const config = getGridConfig(index);

        return (
          <motion.div
            key={photo.src}
            initial={{ opacity: 0, scale: 0.96, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
            className={`relative ${config.col} ${config.aspect} rounded-[3rem] md:rounded-[4rem] overflow-hidden group border border-white/5 bg-[#0A0A0A] shadow-2xl`}
          >
            <Image
              src={photo.src}
              alt="Cinematic Photography"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover scale-[1.01] group-hover:scale-115 transition-transform duration-[3s] ease-[0.19, 1, 0.22, 1] opacity-60 group-hover:opacity-100"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            
            <div className="absolute inset-0 p-12 flex flex-col justify-end">
              <div className="translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-1000 ease-expo">
                 <span className="text-[10px] md:text-xs uppercase tracking-[0.6em] text-brand-red font-black mb-4 block">Visual Archive</span>
                 <h5 className="text-2xl md:text-4xl font-bold font-space uppercase text-white tracking-tighter">Frozen Motion</h5>
              </div>
            </div>
            
            <div className="absolute top-12 right-12 mix-blend-difference">
               <span className="text-xs md:text-sm uppercase tracking-[0.5em] text-white/20 font-light">
                 {index < 9 ? `0${index + 1}` : index + 1}
               </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
