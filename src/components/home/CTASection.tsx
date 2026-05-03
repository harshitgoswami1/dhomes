"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import { Search } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=2000&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-[#0d0d0d]/85" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[#c9a84c] font-medium mb-4 block">
            Ready to Start?
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-light leading-tight mb-6">
            Let&apos;s Find Your
            <span className="block italic text-[#dfc27a]">Perfect Property</span>
          </h2>
          <p className="text-white/60 text-lg mb-10 max-w-2xl mx-auto">
            Whether you&apos;re buying, selling, or renting — our expert team is ready to guide you
            every step of the way.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/properties"
                className="relative overflow-hidden flex items-center justify-center gap-2 px-8 py-3 bg-[#c9a84c] text-white text-sm font-medium tracking-wide transition-all duration-300 group/cta"
                data-cursor="hover"
              >
                <span className="absolute inset-0 bg-[#1a1a1a] translate-x-[-101%] group-hover/cta:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                <Search className="relative z-10 w-4 h-4" />
                <span className="relative z-10">Browse Properties</span>
              </Link>
            <Link
              href="/contact"
              className="px-8 py-4 bg-transparent border border-white/40 hover:border-white text-white text-sm font-medium tracking-wide transition-all duration-300 min-w-[180px] text-center hover:bg-white/10"
            >
              Contact an Agent
            </Link>
          </div>

          <div className="flex items-center justify-center gap-8 mt-12 pt-12 border-t border-white/20">
            <a
              href="tel:+15551234567"
              className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors duration-300"
            >
              <Phone className="w-4 h-4 text-[#c9a84c]" />
              +1 (555) 123-4567
            </a>
            <a
              href="mailto:hello@dhomes.com"
              className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors duration-300"
            >
              <Mail className="w-4 h-4 text-[#c9a84c]" />
              hello@dhomes.com
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
