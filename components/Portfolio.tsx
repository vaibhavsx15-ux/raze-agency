"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "Vanguard Fitness",
    category: "Gym Brands",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
    size: "large",
  },
  {
    id: 2,
    title: "Lumia Skin",
    category: "Beauty Brands",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800",
    size: "small",
  },
  {
    id: 3,
    title: "Aura Jewelry",
    category: "Jewelry Brands",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800",
    size: "medium",
  },
  {
    id: 4,
    title: "CyberPulse AI",
    category: "AI Business",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    size: "medium",
  },
  {
    id: 5,
    title: "Elite Watches",
    category: "Luxury Products",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800",
    size: "small",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32 bg-black">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8"
        >
          <div>
            <h2 className="text-sm uppercase tracking-[0.5em] text-brand-red mb-4">Portfolio</h2>
            <h3 className="text-4xl md:text-6xl font-bold font-space uppercase">Selected Work</h3>
          </div>
          <button className="text-xs uppercase tracking-[0.3em] text-white/50 hover:text-white transition-colors border-b border-white/20 pb-2">
            View All Projects
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[300px]">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl ${
                project.size === "large" ? "md:col-span-2 md:row-span-2" : 
                project.size === "medium" ? "md:col-span-2" : ""
              }`}
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 z-10" />
              
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 flex flex-col justify-end p-8 z-20">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                >
                  <span className="text-[10px] uppercase tracking-widest text-brand-red font-bold mb-2 block">
                    {project.category}
                  </span>
                  <h4 className="text-2xl font-bold font-space uppercase mb-4">{project.title}</h4>
                  <button className="text-[10px] uppercase tracking-widest font-bold px-4 py-2 bg-white text-black opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    View Project
                  </button>
                </motion.div>
              </div>

              {/* Cinematic Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
