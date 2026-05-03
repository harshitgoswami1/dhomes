"use client";

import { motion } from "framer-motion";
import { Home, Users, Trophy, MapPin } from "lucide-react";

const stats = [
  { icon: Home, value: "500+", label: "Properties Listed", description: "Across premium locations" },
  { icon: Users, value: "1,200+", label: "Happy Clients", description: "Families placed in dream homes" },
  { icon: Trophy, value: "15+", label: "Years Experience", description: "Industry-leading expertise" },
  { icon: MapPin, value: "25+", label: "Cities Covered", description: "Nationwide presence" },
];

export function StatsSection() {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[#c9a84c] font-medium mb-3 block">
            By the Numbers
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-white leading-tight">
            Trusted by Thousands
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map(({ icon: Icon, value, label, description }, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-center group"
            >
              <div className="w-14 h-14 border border-[#c9a84c]/30 flex items-center justify-center mx-auto mb-5 group-hover:border-[#c9a84c] transition-colors duration-300">
                <Icon className="w-6 h-6 text-[#c9a84c]" />
              </div>
              <p className="font-display text-4xl md:text-5xl font-semibold text-white mb-2">
                {value}
              </p>
              <p className="text-sm font-medium text-white/80 mb-1">{label}</p>
              <p className="text-xs text-white/40">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
