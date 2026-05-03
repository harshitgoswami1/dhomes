"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const types = [
  {
    type: "villa",
    label: "Villas",
    description: "Spacious luxury villas with private pools and gardens",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&q=80",
  },
  {
    type: "apartment",
    label: "Apartments",
    description: "Modern city apartments with premium amenities",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80",
  },
  {
    type: "penthouse",
    label: "Penthouses",
    description: "Exclusive sky-high residences with breathtaking views",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
  },
  {
    type: "house",
    label: "Houses",
    description: "Family homes in sought-after neighborhoods",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80",
  },
];

export function PropertyTypesSection() {
  return (
    <section className="py-24 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[#c9a84c] font-medium mb-3 block">
            Explore by Category
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-white leading-tight">
            Property
            <span className="italic font-normal text-white/40"> Types</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {types.map(({ type, label, description, image }, index) => (
            <motion.div
              key={type}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href={`/properties?type=${type}`}
                className="group relative block h-72 overflow-hidden"
              >
                <Image
                  src={image}
                  alt={label}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <h3 className="font-display text-2xl font-semibold text-white mb-1">{label}</h3>
                  <p className="text-xs text-white/70 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                    {description}
                  </p>
                </div>
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#c9a84c] group-hover:w-full transition-all duration-500" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
