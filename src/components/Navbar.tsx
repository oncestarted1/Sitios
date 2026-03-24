import { motion } from "motion/react";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-3rem)] max-w-5xl"
    >
      <div className="flex items-center justify-between px-8 py-3 bg-white/70 backdrop-blur-xl rounded-full shadow-[0_20px_40px_rgba(56,56,51,0.06)] border border-white/40">
        <div className="text-2xl font-black text-on-surface tracking-tighter font-headline">
          CuratorSaaS
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-semibold text-primary border-b-2 border-primary pb-0.5 transition-all">Platform</a>
          <a href="#" className="text-sm font-semibold text-on-surface/60 hover:text-on-surface transition-colors">Solutions</a>
          <a href="#" className="text-sm font-semibold text-on-surface/60 hover:text-on-surface transition-colors">Resources</a>
          <a href="#" className="text-sm font-semibold text-on-surface/60 hover:text-on-surface transition-colors">Pricing</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-sm font-semibold text-on-surface/60 hover:text-on-surface transition-colors px-4 py-2">
            Log In
          </button>
          <button className="bg-gradient-to-r from-primary to-primary-container text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
            Get Started
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
