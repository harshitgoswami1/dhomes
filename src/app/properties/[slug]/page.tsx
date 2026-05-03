import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, MapPin } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { PropertyGallery } from "@/components/properties/PropertyGallery";
import { Badge } from "@/components/ui/Badge";
import { client, queries, urlFor } from "@/lib/sanity";
import { Property } from "@/types";

export const revalidate = 60;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const property = await client.fetch<Property>(queries.propertyBySlug(slug)).catch(() => null);

  if (!property) return { title: "Property Not Found" };

  return {
    title: property.title,
    description: property.description,
    openGraph: {
      images: [urlFor(property.galleryImages[0]).width(1200).height(630).fit("crop").url()],
    },
  };
}

export default async function PropertyDetailPage({ params }: Props) {
  const { slug } = await params;
  const property = await client.fetch<Property>(queries.propertyBySlug(slug)).catch(() => null);

  if (!property) notFound();
  const propertyTypes = property.propertyTypes ?? [];

  return (
    <MainLayout>
      <div className="pt-24 pb-0 bg-[#0d0d0d] border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <nav className="flex items-center gap-2 text-sm text-white/40">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/properties" className="hover:text-white transition-colors">
              Properties
            </Link>
            <span>/</span>
            <span className="text-white/70 truncate max-w-xs">{property.title}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <PropertyGallery images={property.galleryImages} title={property.title} />
          </div>

          <div className="space-y-8">
            <div className="border border-white/[0.06] bg-[#141414] p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                {propertyTypes.map((type) => (
                  <Badge key={type} variant="muted" className="capitalize">
                    {type}
                  </Badge>
                ))}
              </div>

              <h1 className="font-display text-3xl md:text-4xl font-semibold text-white leading-tight mb-4">
                {property.title}
              </h1>

              <div className="flex items-center gap-2 text-white/50 text-sm mb-6">
                <MapPin className="w-4 h-4 text-[#c9a84c]" />
                <span>{property.location}</span>
              </div>

              <div className="border-t border-white/[0.08] pt-6">
                <h2 className="font-display text-2xl font-semibold text-white mb-4">
                  Description
                </h2>
                <p className="text-white/65 leading-8 whitespace-pre-line">
                  {property.description}
                </p>
              </div>
            </div>

            {property.amenities && property.amenities.length > 0 && (
              <div className="border border-white/[0.06] bg-[#141414] p-6 md:p-8">
                <h2 className="font-display text-2xl font-semibold text-white mb-5">
                  Amenities
                </h2>
                <div className="space-y-4">
                  {property.amenities.map((amenity) => (
                    <div
                      key={amenity._key || amenity.title}
                      className="border border-white/[0.08] bg-black/20 p-4"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-[#c9a84c] shrink-0 mt-1" />
                        <div>
                          <h3 className="text-white font-medium mb-1">{amenity.title}</h3>
                          {amenity.description && (
                            <p className="text-sm text-white/55 leading-6">
                              {amenity.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
