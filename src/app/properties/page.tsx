import { Suspense } from "react";
import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { PropertyFilters } from "@/components/properties/PropertyFilters";
import { PropertiesGrid } from "@/components/properties/PropertiesGrid";
import { client } from "@/lib/sanity";
import { Property } from "@/types";

export const metadata: Metadata = {
  title: "Properties",
  description: "Browse our curated collection of premium properties.",
};

export const revalidate = 60;

interface SearchParams {
  type?: string;
  q?: string;
}

async function getProperties(filters: SearchParams): Promise<Property[]> {
  const conditions: string[] = ['_type == "property"'];

  if (filters.type) {
    conditions.push(
      `"${filters.type}" in coalesce(propertyTypes, select(defined(propertyType) => [propertyType], []))`
    );
  }
  if (filters.q) {
    const q = filters.q.toLowerCase();
    conditions.push(`(lower(title) match "*${q}*" || lower(location) match "*${q}*")`);
  }

  const filter = conditions.join(" && ");
  const query = `*[${filter}] | order(_createdAt desc) {
    _id, _createdAt, title, slug,
    "propertyTypes": coalesce(propertyTypes, select(defined(propertyType) => [propertyType], [])),
    description, galleryImages, location
  }`;

  return client.fetch<Property[]>(query).catch(() => []);
}

interface PropertiesPageProps {
  searchParams: Promise<SearchParams>;
}

export default async function PropertiesPage({ searchParams }: PropertiesPageProps) {
  const filters = await searchParams;
  const properties = await getProperties(filters);
  const filterCount = Object.values(filters).filter(Boolean).length;

  return (
    <MainLayout>
      <div className="bg-[#0a0a0a] pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-xs tracking-[0.3em] uppercase text-[#c9a84c] font-medium mb-3 block">
            Our Portfolio
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-semibold text-white leading-tight">
            All Properties
          </h1>
          <p className="text-white/50 mt-3 text-sm">
            {properties.length} propert{properties.length === 1 ? "y" : "ies"} found
            {filterCount > 0 && " matching your filters"}
          </p>
        </div>
      </div>

      <Suspense>
        <PropertyFilters />
      </Suspense>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <PropertiesGrid properties={properties} />
      </div>
    </MainLayout>
  );
}
