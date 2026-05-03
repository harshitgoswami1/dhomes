"use client";

import { motion } from "framer-motion";
import { Property } from "@/types";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { Home } from "lucide-react";
import Link from "next/link";

interface PropertiesGridProps {
  properties: Property[];
}

export function PropertiesGrid({ properties }: PropertiesGridProps) {
  if (!properties.length) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center">
        <div className="w-20 h-20 bg-[#1a1a1a] flex items-center justify-center mb-6">
          <Home className="w-8 h-8 text-[#c9a84c]" />
        </div>
        <h3 className="font-display text-2xl font-semibold text-white mb-2">
          No properties found
        </h3>
        <p className="text-white/50 text-sm mb-6 max-w-sm">
          Try adjusting your filters or check back later for new listings.
        </p>
        <Link
          href="/properties"
          className="px-6 py-3 bg-[#c9a84c] text-white text-sm font-medium tracking-wide hover:bg-[#a8882a] transition-colors duration-300"
        >
          Clear Filters
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {properties.map((property, index) => (
        <motion.div
          key={property._id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.5), ease: [0.16, 1, 0.3, 1] }}
        >
          <PropertyCard property={property} priority={index < 6} />
        </motion.div>
      ))}
    </div>
  );
}
