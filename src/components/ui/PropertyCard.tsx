import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Property } from "@/types";
import { Badge } from "./Badge";
import { urlFor } from "@/lib/sanity";

interface PropertyCardProps {
  property: Property;
  priority?: boolean;
}

export function PropertyCard({ property, priority = false }: PropertyCardProps) {
  const primaryImage = property.galleryImages[0];
  const propertyTypes = property.propertyTypes ?? [];
  const imageUrl = urlFor(primaryImage).width(800).height(560).fit("crop").url();
  const excerpt =
    property.description.length > 120
      ? `${property.description.slice(0, 117).trimEnd()}...`
      : property.description;

  return (
    <Link href={`/properties/${property.slug.current}`} className="group block">
      <div className="overflow-hidden bg-[#141414] border border-white/[0.06] transition-all duration-500 hover:shadow-2xl hover:shadow-black/30 hover:-translate-y-1">
        <div className="relative h-64 overflow-hidden">
          <Image
            src={imageUrl}
            alt={primaryImage.alt || property.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <div className="absolute top-4 left-4 flex flex-wrap gap-2 max-w-[calc(100%-2rem)]">
            {propertyTypes.map((type) => (
              <Badge key={type} variant="dark" className="capitalize">
                {type}
              </Badge>
            ))}
          </div>
        </div>

        <div className="p-6">
          <h3 className="font-display text-xl font-semibold text-white leading-tight group-hover:text-[#c9a84c] transition-colors duration-300 mb-2">
            {property.title}
          </h3>

          <div className="flex items-center gap-1.5 text-white/50 text-sm mb-4">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#c9a84c]" />
            <span>{property.location}</span>
          </div>

          <div className="border-t border-white/[0.08] pt-5">
            <p className="text-sm text-white/65 leading-relaxed">{excerpt}</p>
          </div>

          <div className="flex items-center justify-end mt-5">
            <span className="text-xs text-[#c9a84c] font-medium tracking-wider uppercase group-hover:translate-x-1 transition-transform duration-300">
              View Details →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
