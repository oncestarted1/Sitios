import { motion } from "motion/react";
import { BarChart3, Share2, Cloud, ShieldCheck, Zap, Globe } from "lucide-react";

export default function Features() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-12 gap-6">
        
        {/* AI-Powered Analytics */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-[3rem] p-10 shadow-[0_20px_40px_rgba(56,56,51,0.06)] flex flex-col md:flex-row gap-10 border border-outline-variant/10"
        >
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <h2 className="font-headline text-3xl font-bold mb-4 text-on-surface">AI-Powered Analytics</h2>
              <p className="text-on-surface-variant leading-relaxed mb-8">
                Go beyond simple charts. Our neural engine deciphers complex patterns in your engagement data, suggesting editorial pivots in real-time.
              </p>
            </div>
            <div className="flex gap-4">
              <span className="px-4 py-2 rounded-lg bg-surface-container text-on-surface-variant text-[10px] font-bold uppercase tracking-wider">Predictive</span>
              <span className="px-4 py-2 rounded-lg bg-surface-container text-on-surface-variant text-[10px] font-bold uppercase tracking-wider">Real-Time</span>
            </div>
          </div>
          <div className="flex-1 min-h-[240px] rounded-2xl overflow-hidden bg-surface-container-low relative">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHYeuOZu92mKZxDnS47O6dWeVw3Fn_iETc5on_ZUv1FMYYLBNHxyr20q_rALT5ADvihhDF1Mk9Q_VKhQFE1Y3uqO9HSPTOvJBMGmVPYSoreasWZ7f_od9YaP0tIUC-muxwiyTjJdUGCo9WSYhXJo4U1tTqZBkHdR20G2K4faDriCFlRP_54aW1UvKIozO_Dt9Eco8NFDxPXt0vaHDSjkqJYrmzijO-o3AAogt_2n-t6FzqcgSUbyuwIJEtHtdn9irO-ubxuQaJTRU" 
              alt="Analytics Dashboard" 
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent" />
          </div>
        </motion.div>

        {/* Seamless Integration */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="col-span-12 lg:col-span-4 bg-surface-container rounded-[3rem] p-10 flex flex-col justify-between border border-outline-variant/5"
        >
          <div>
            <div className="w-12 h-12 rounded-2xl bg-secondary-container flex items-center justify-center mb-6">
              <Share2 className="w-6 h-6 text-on-secondary-container" />
            </div>
            <h2 className="font-headline text-3xl font-bold mb-4 text-on-surface">Seamless Integration</h2>
            <p className="text-on-surface-variant leading-relaxed">
              Connect your existing stack in minutes. From CMS to CRM, our universal adapter ensures your data flows without friction.
            </p>
          </div>
          <div className="mt-12 space-y-4">
            {[
              { icon: Zap, label: "Robust API Access" },
              { icon: ShieldCheck, label: "One-Click Plugins", offset: true },
              { icon: Globe, label: "Webhooks Enabled" }
            ].map((item, i) => (
              <div 
                key={i} 
                className={`flex items-center gap-4 p-4 rounded-2xl bg-surface-container-lowest shadow-sm ${item.offset ? 'translate-x-4' : ''}`}
              >
                <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center">
                  <item.icon className="w-4 h-4 text-on-surface-variant" />
                </div>
                <span className="font-bold text-sm">{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Cloud Infrastructure */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="col-span-12 bg-surface-container-low rounded-[3rem] p-12 flex flex-col justify-center relative overflow-hidden group min-h-[400px]"
        >
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 group-hover:opacity-20 transition-opacity duration-700">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAugTkdAm8cZiIUAcf8TQW1-6etMoDC_t446qInzUFTifo1uNt8YRJj-FAElIZivzFHNyFicUlQ-jasNFFqrJ2o0Ua-tQOhbCA_Vwr7oVTQ6XZTjDTSciu6_NgF7WXYBCKcFIQ1oVbnsi4uFTTd8VtdyRui4iecy3QyHsgYOiLvqPKrb3oCr6YWKvORuPkzgAE1cOyI62KKgD8JGwlXYjHO2E6Qtaz7qxq3ekV7VKHvBN4hnpvRf0us-YVgLmsnlTQixZVoyZ21Tnc" 
              alt="Cloud Infrastructure" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10 max-w-2xl">
            <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center mb-6">
              <Cloud className="w-6 h-6 text-primary" />
            </div>
            <h2 className="font-headline text-4xl font-bold mb-6 text-on-surface">Cloud Infrastructure</h2>
            <p className="text-xl text-on-surface-variant leading-relaxed">
              Scale with confidence. Our globally distributed architecture ensures 99.9% uptime and low-latency response times for users everywhere.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
