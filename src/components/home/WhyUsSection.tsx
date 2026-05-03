"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

const benefits = [
  "Expert agents with deep local market knowledge",
  "Curated portfolio of premium properties only",
  "Transparent, no-surprise pricing",
  "End-to-end support from search to handover",
  "Trusted by 1,200+ satisfied families",
];

export function WhyUsSection() {
  return (
    <section className="py-24 bg-[#111111] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative h-[500px] md:h-[600px] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1560184897-ae75f418493e?w=900&q=80"
                alt="Luxury interior"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Accent box */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#1a1a1a] border border-white/[0.06] -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 border-2 border-[#c9a84c] -z-10" />

            {/* Floating card */}
            <div className="absolute bottom-8 right-8 bg-[#1a1a1a] border border-white/[0.08] shadow-xl p-5 max-w-[180px]">
              <p className="font-display text-3xl font-semibold text-white">15+</p>
              <p className="text-xs text-white/50 mt-1 leading-relaxed">
                Years of excellence in premium real estate
              </p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-xs tracking-[0.3em] uppercase text-[#c9a84c] font-medium mb-4 block">
              Why Choose Us
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-white leading-tight mb-6">
              We Don&apos;t Just List
              <span className="block italic font-normal text-white/40">We Deliver Dreams</span>
            </h2>
            <p className="text-white/50 leading-relaxed mb-8">
              At Dhomes, we believe finding your perfect home should be a luxury experience in itself.
              Our dedicated team combines deep market expertise with a genuine passion for matching
              people with properties that elevate their lives.
            </p>

            <ul className="space-y-4 mb-10">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={benefit}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="flex items-start gap-3 text-sm text-white/80"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#c9a84c] shrink-0 mt-0.5" />
                  {benefit}
                </motion.li>
              ))}
            </ul>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#c9a84c] hover:bg-[#a8882a] text-white text-sm font-medium tracking-wide transition-all duration-300"
            >
              Learn More About Us
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
