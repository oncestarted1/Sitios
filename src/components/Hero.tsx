import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="pt-40 pb-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-12 gap-6">
        {/* Main Hero Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="col-span-12 lg:col-span-8 flex flex-col justify-center p-12 bg-surface-container-low rounded-[3rem] relative overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary-container/10 rounded-full blur-3xl" />
          
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/50 border border-outline-variant/10 rounded-full w-fit mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] font-bold tracking-widest uppercase text-on-surface-variant">Version 4.0 is live</span>
          </div>

          <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-on-surface tracking-tight leading-[1.1] mb-8">
            Intelligence that <span className="text-primary italic">feels</span> human.
          </h1>
          
          <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl mb-12 leading-relaxed">
            Elevate your digital presence with tools designed for the modern curator. We've bridged the gap between raw data and editorial excellence.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-primary text-white rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-xl shadow-primary/20 flex items-center gap-2">
              Start Building
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 bg-surface-container-high text-on-surface rounded-full font-bold text-lg hover:bg-surface-container-highest transition-colors">
              View Documentation
            </button>
          </div>
        </motion.div>

        {/* Hero Visual Asset */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="col-span-12 lg:col-span-4 h-[400px] lg:h-auto rounded-[3rem] bg-surface-container overflow-hidden group"
        >
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrp-vYFKsJWtnGx7bohvf5iYGKKAId279EFJ-Vo1ib0J0ILBMSY954c7fjFh1k4fxlY9efUnH7KtiCXUFRmRqEr8U88CKdciaV5ERvW_tLr2NcsmrBXJ4AAg-qlh73URG5n38A9RnCYk88uHv7qvL46IOjFpK09k6tkIKTCubvzY53-4AMgSQCQhMfMP9Rwt_Gru60fOla1If5Y5df_sMKaOXrkjWajTaPO-DMRvtCeq-RaRyH358brIXxq_4VHbAHYUAKdDHAtYk" 
            alt="Abstract 3D render" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </motion.div>
      </div>
    </section>
  );
}
