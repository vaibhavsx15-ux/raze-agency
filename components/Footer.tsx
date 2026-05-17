export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-black">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-2xl font-bold tracking-tighter font-space uppercase">
          RA<span className="text-brand-red">ZE</span>
        </div>
        
        <div className="flex items-center gap-8 text-[10px] uppercase tracking-widest text-white/30">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Cookies</a>
        </div>

        <div className="text-[10px] uppercase tracking-widest text-white/30">
          © 2026 RA<span className="text-brand-red">ZE</span> Agency. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
