"use client";

import { useState, useEffect, useRef, useMemo, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

const UGCSection = memo(({ videos }: { videos: PortfolioAsset[] }) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
    {videos.map((video, index) => (
      <motion.div
        key={video.src}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, delay: index * 0.05 }}
        className="group relative aspect-[9/16] bg-[#0A0A0A] rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-brand-red/40 transition-all duration-700 shadow-2xl"
      >
        <video
          src={video.src}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover scale-[1.01] group-hover:scale-110 transition-transform duration-[1.5s] ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
        <div className="absolute bottom-8 left-8 right-8">
           <div className="w-8 h-8 rounded-full bg-brand-red flex items-center justify-center shadow-2xl mb-3">
             <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[7px] border-l-white border-b-[4px] border-b-transparent ml-0.5" />
           </div>
           <p className="text-[9px] uppercase tracking-[0.3em] text-white/70 font-bold">Dynamic Content</p>
        </div>
      </motion.div>
    ))}
  </div>
));

UGCSection.displayName = "UGCSection";

const CinematicVideosSection = memo(({ videos }: { videos: PortfolioAsset[] }) => (
  <div className="space-y-24 md:space-y-32">
    {videos.map((video, index) => {
      const isFeatured = index === 0;
      return (
        <motion.div
          key={video.src}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`relative overflow-hidden rounded-[3rem] md:rounded-[4rem] border border-white/10 bg-[#0A0A0A] group ${
            isFeatured ? "aspect-[21/9]" : "aspect-video md:max-w-[90%] mx-auto"
          }`}
        >
          <video
            src={video.src}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
          <div className="absolute inset-0 flex flex-col justify-end p-10 md:p-16">
            <div className="h-[1px] w-12 bg-brand-red mb-6" />
            <h4 className="text-3xl md:text-6xl font-bold font-space uppercase text-white leading-none tracking-tighter">
              {isFeatured ? "Masterpiece Edition" : "Cinematic Mastery"}
            </h4>
          </div>
        </motion.div>
      );
    })}
  </div>
));

CinematicVideosSection.displayName = "CinematicVideosSection";

const PhotographySection = memo(({ photos }: { photos: PortfolioAsset[] }) => (
  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
    {photos.map((photo, index) => {
      const config = [
        "md:col-span-8 aspect-[16/10]",
        "md:col-span-4 aspect-[4/5]",
        "md:col-span-5 aspect-square",
        "md:col-span-7 aspect-[16/9]",
        "md:col-span-12 aspect-[21/9]",
      ][index % 5];
      
      const [col, aspect] = config.split(" ");

      return (
        <motion.div
          key={photo.src}
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={`relative ${col} ${aspect} rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden group border border-white/5 bg-[#0A0A0A]`}
        >
          <Image
            src={photo.src}
            alt="Photography"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover opacity-60 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="absolute inset-0 p-10 flex flex-col justify-end translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
             <span className="text-[10px] uppercase tracking-[0.4em] text-brand-red font-black mb-2 block">Archive</span>
             <h5 className="text-xl md:text-2xl font-bold font-space uppercase text-white">Visual Story</h5>
          </div>
        </motion.div>
      );
    })}
  </div>
));

PhotographySection.displayName = "PhotographySection";

export default function Portfolio({ data }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState("ugc");
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".portfolio-reveal", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".portfolio-trigger",
          start: "top 85%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const activeDescription = useMemo(() => 
    categories.find(c => c.id === activeCategory)?.description
  , [activeCategory]);

  return (
    <section id="portfolio" ref={sectionRef} className="py-32 bg-[#050505] relative overflow-hidden">
      <div className="absolute top-1/4 -right-1/4 w-1/2 h-1/2 bg-brand-red/[0.03] blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="portfolio-trigger mb-20 md:mb-28">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-[0.6em] text-brand-red font-semibold mb-8"
          >
            Portfolio
          </motion.h2>
          
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10">
            <div className="portfolio-reveal">
              <h3 className="text-6xl md:text-9xl font-bold font-space uppercase leading-[0.85] tracking-tighter">
                Curated <br /><span className="text-white/10 outline-text">Vision</span>
              </h3>
              <p className="mt-8 text-white/40 text-sm md:text-base max-w-md leading-relaxed">
                {activeDescription}
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2 bg-white/[0.02] p-1.5 rounded-full border border-white/5 backdrop-blur-xl">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-6 md:px-8 py-3.5 rounded-full text-[10px] md:text-xs uppercase tracking-[0.2em] transition-all duration-500 relative group ${
                    activeCategory === cat.id ? "text-white" : "text-white/40 hover:text-white/70"
                  }`}
                >
                  {activeCategory === cat.id && (
                    <motion.div
                      layoutId="portfolio-nav"
                      className="absolute inset-0 bg-brand-red rounded-full"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10 font-bold">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {activeCategory === "ugc" && <UGCSection videos={data.ugcVideos} />}
            {activeCategory === "cinematic-vids" && <CinematicVideosSection videos={data.cinematicVideos} />}
            {activeCategory === "photography" && <PhotographySection photos={data.cinematicPhotos} />}
          </motion.div>
        </AnimatePresence>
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
