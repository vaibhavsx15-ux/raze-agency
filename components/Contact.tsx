"use client";

import { motion } from "framer-motion";
import { Send, Mail } from "lucide-react";
import { FaInstagram, FaXTwitter, FaLinkedinIn } from "react-icons/fa6";

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-black">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Left Side: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm uppercase tracking-[0.5em] text-brand-red mb-4">Contact</h2>
            <h3 className="text-4xl md:text-6xl font-bold font-space mb-8 uppercase leading-tight">
              Let's Build <br /> The <span className="text-white/30">Next Elite</span> <br /> AI System.
            </h3>
            <p className="text-white/50 text-lg mb-12 max-w-md">
              We are currently accepting new projects. Reach out to discuss how we can automate and elevate your business.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-brand-red transition-colors duration-500">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/30">Email Us</p>
                  <p className="text-xl font-space">hello@raze.agency</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              {[FaInstagram, FaXTwitter, FaLinkedinIn].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -5, color: "#c1121f" }}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/50 hover:text-white transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="p-8 md:p-12 glass rounded-3xl relative overflow-hidden"
          >
            <form className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all duration-300 placeholder:text-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">Business Name</label>
                  <input
                    type="text"
                    placeholder="Elite Co."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all duration-300 placeholder:text-white/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">Email</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all duration-300 placeholder:text-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">Phone</label>
                  <input
                    type="tel"
                    placeholder="+1 234 567 890"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all duration-300 placeholder:text-white/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">Message</label>
                <textarea
                  rows={4}
                  placeholder="How can we help you?"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all duration-300 placeholder:text-white/20 resize-none"
                />
              </div>

              <button className="w-full py-5 bg-white text-black font-bold uppercase tracking-[0.2em] text-sm hover:bg-brand-red hover:text-white transition-all duration-300 flex items-center justify-center gap-3 group">
                Send Inquiry
                <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>

            {/* Background Glow */}
            <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-brand-red/10 rounded-full blur-[80px] pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
