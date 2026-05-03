"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Property } from "@/types";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { ArrowRight } from "lucide-react";

interface FeaturedPropertiesProps {
  properties: Property[];
}

export function FeaturedProperties({ properties }: FeaturedPropertiesProps) {
  if (!properties.length) return null;

  return (
    <section className="py-24 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-xs tracking-[0.3em] uppercase text-[#c9a84c] font-medium mb-3 block">
              Handpicked for You
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-white leading-tight">
              Featured
              <span className="block italic font-normal text-white/40">Properties</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="/properties"
              className="group flex items-center gap-2 text-sm font-medium text-white/70 hover:text-[#c9a84c] transition-colors duration-300"
            >
              View All Properties
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <motion.div
              key={property._id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <PropertyCard property={property} priority={index < 3} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
