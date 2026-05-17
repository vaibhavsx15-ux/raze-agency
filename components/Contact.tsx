"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Send, Mail, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { FaInstagram, FaXTwitter, FaLinkedinIn } from "react-icons/fa6";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    business: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus("success");
        setFormData({ name: "", business: "", email: "", phone: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        throw new Error(data.message || "Something went wrong.");
      }
    } catch (err: any) {
      console.error("Submission error:", err);
      setStatus("error");
      setErrorMessage(err.message || "Failed to synchronize inquiry.");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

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
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    disabled={status === "loading" || status === "success"}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all duration-300 placeholder:text-white/20 disabled:opacity-50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">Business Name</label>
                  <input
                    type="text"
                    name="business"
                    value={formData.business}
                    onChange={handleChange}
                    placeholder="Elite Co."
                    disabled={status === "loading" || status === "success"}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all duration-300 placeholder:text-white/20 disabled:opacity-50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    disabled={status === "loading" || status === "success"}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all duration-300 placeholder:text-white/20 disabled:opacity-50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 234 567 890"
                    disabled={status === "loading" || status === "success"}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all duration-300 placeholder:text-white/20 disabled:opacity-50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/50 ml-1">Message</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  disabled={status === "loading" || status === "success"}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all duration-300 placeholder:text-white/20 resize-none disabled:opacity-50"
                />
              </div>

              <button 
                type="submit"
                disabled={status === "loading" || status === "success"}
                className={`w-full py-5 font-bold uppercase tracking-[0.2em] text-sm transition-all duration-500 flex items-center justify-center gap-3 group relative overflow-hidden ${
                  status === "success" 
                    ? "bg-green-600 text-white" 
                    : status === "error"
                    ? "bg-brand-red text-white"
                    : "bg-white text-black hover:bg-brand-red hover:text-white"
                }`}
              >
                {status === "loading" ? (
                  <>
                    Synchronizing...
                    <Loader2 className="w-4 h-4 animate-spin" />
                  </>
                ) : status === "success" ? (
                  <>
                    Inquiry Sent
                    <CheckCircle2 className="w-4 h-4" />
                  </>
                ) : status === "error" ? (
                  <>
                    Try Again
                    <AlertCircle className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Send Inquiry
                    <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>

              <AnimatePresence>
                {status === "success" && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[10px] uppercase tracking-[0.2em] text-green-500 text-center font-bold"
                  >
                    Signal received. Our strategy team will contact you shortly.
                  </motion.p>
                )}
                {status === "error" && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[10px] uppercase tracking-[0.2em] text-brand-red text-center font-bold"
                  >
                    {errorMessage}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>

            {/* Background Glow */}
            <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-brand-red/10 rounded-full blur-[80px] pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
