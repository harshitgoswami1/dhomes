"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { Testimonial } from "@/types";
import { urlFor } from "@/lib/sanity";

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

const fallbackTestimonials: Testimonial[] = [
  {
    _id: "1",
    name: "Sarah Johnson",
    role: "Home Buyer",
    content:
      "Dhomes made finding our dream home an absolute pleasure. Their team's expertise and dedication was unmatched. We found the perfect villa within weeks.",
    rating: 5,
  },
  {
    _id: "2",
    name: "Michael Chen",
    role: "Property Investor",
    content:
      "I've worked with many agencies but Dhomes stands apart. Their market knowledge and curated listings saved me months of searching. Highly recommend.",
    rating: 5,
  },
  {
    _id: "3",
    name: "Emily Rodriguez",
    role: "First-time Buyer",
    content:
      "As a first-time buyer, the process felt daunting. Dhomes held my hand through every step, explained everything clearly, and helped me secure a great deal.",
    rating: 5,
  },
];

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const items = testimonials.length ? testimonials : fallbackTestimonials;

  return (
    <section className="py-24 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[#c9a84c] font-medium mb-3 block">
            Client Stories
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-white leading-tight">
            What Our Clients
            <span className="block italic font-normal text-white/40">Say About Us</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((t, index) => (
            <motion.div
              key={t._id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#141414] p-8 border border-white/[0.06] relative group hover:shadow-xl hover:shadow-black/20 transition-shadow duration-500"
            >
              <Quote className="w-8 h-8 text-[#c9a84c]/30 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#c9a84c] text-[#c9a84c]" />
                ))}
              </div>

              <p className="text-white/70 text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.content}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                {t.photo ? (
                  <div className="relative w-10 h-10 overflow-hidden rounded-full shrink-0">
                    <Image
                      src={urlFor(t.photo).width(80).height(80).fit("crop").url()}
                      alt={t.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-10 h-10 bg-[#c9a84c] flex items-center justify-center text-white font-medium shrink-0 rounded-full">
                    {t.name[0]}
                  </div>
                )}
                <div>
                  <p className="font-medium text-sm text-white">{t.name}</p>
                  <p className="text-xs text-white/40">{t.role}</p>
                </div>
              </div>

              {/* Accent */}
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#c9a84c] group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
