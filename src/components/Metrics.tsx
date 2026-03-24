import { motion } from "motion/react";

const metrics = [
  { value: "99.9%", label: "Guaranteed Uptime" },
  { value: "250ms", label: "Average Latency" },
  { value: "140+", label: "Global Edge Nodes" }
];

export default function Metrics() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-outline-variant/10 pt-16">
        {metrics.map((metric, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="font-headline text-6xl font-black text-primary mb-2 tracking-tighter">
              {metric.value}
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold">
              {metric.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
