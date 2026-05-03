"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { SanityImage } from "@/types";
import { urlFor } from "@/lib/sanity";

interface PropertyGalleryProps {
  images: SanityImage[];
  title: string;
}

export function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prev = () =>
    setLightboxIndex((index) =>
      index !== null ? (index - 1 + images.length) % images.length : null
    );
  const next = () =>
    setLightboxIndex((index) => (index !== null ? (index + 1) % images.length : null));

  return (
    <>
      <div className="space-y-4">
        <div
          className="relative overflow-hidden border border-white/[0.08] bg-[#121212] cursor-pointer group"
          style={{ aspectRatio: "4 / 3" }}
          onClick={() => openLightbox(activeIndex)}
        >
          <Image
            src={urlFor(images[activeIndex]).width(1400).height(1050).fit("crop").url()}
            alt={images[activeIndex].alt || title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-black/70 backdrop-blur-sm border border-white/10 p-2">
              <Expand className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>

        {images.length > 1 && (
          <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
            {images.map((image, index) => (
              <button
                key={image.asset._ref}
                type="button"
                className={`relative overflow-hidden border transition-colors ${
                  index === activeIndex
                    ? "border-[#c9a84c]"
                    : "border-white/[0.08] hover:border-white/25"
                }`}
                style={{ aspectRatio: "1 / 1" }}
                onClick={() => setActiveIndex(index)}
              >
                <Image
                  src={urlFor(image).width(400).height(400).fit("crop").url()}
                  alt={image.alt || `${title} ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 25vw, 10vw"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={(event) => {
              event.stopPropagation();
              prev();
            }}
            className="absolute left-6 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition-colors p-2"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <div
            className="relative w-full max-w-5xl mx-16 aspect-video"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={urlFor(images[lightboxIndex]).width(1800).height(1200).fit("crop").url()}
              alt={images[lightboxIndex].alt || title}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>

          <button
            onClick={(event) => {
              event.stopPropagation();
              next();
            }}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition-colors p-2"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 text-sm">
            {lightboxIndex + 1} / {images.length}
          </p>
        </div>
      )}
    </>
  );
}
