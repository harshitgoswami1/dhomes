import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";
import { SanityImage } from "@/types";

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "your-project-id",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-01-01",
  useCdn: true,
});

const builder = createImageUrlBuilder(client);

export function urlFor(source: SanityImage) {
  return builder.image(source);
}

export const queries = {
  featuredProperties: `*[_type == "property"] | order(_createdAt desc)[0...6] {
    _id, _createdAt, title, slug,
    "propertyTypes": coalesce(propertyTypes, select(defined(propertyType) => [propertyType], [])),
    description, galleryImages, location
  }`,

  allProperties: `*[_type == "property"] | order(_createdAt desc) {
    _id, _createdAt, title, slug,
    "propertyTypes": coalesce(propertyTypes, select(defined(propertyType) => [propertyType], [])),
    description, galleryImages, location
  }`,

  propertyBySlug: (slug: string) => `*[_type == "property" && slug.current == "${slug}"][0] {
    _id, _createdAt, title, slug,
    "propertyTypes": coalesce(propertyTypes, select(defined(propertyType) => [propertyType], [])),
    description, galleryImages, location, amenities
  }`,

  testimonials: `*[_type == "testimonial"] | order(_createdAt desc)[0...6] {
    _id, name, role, content, rating, photo
  }`,

  agents: `*[_type == "agent"] | order(name asc) {
    _id, name, role, phone, email, photo
  }`,

  propertyStats: `{
    "totalProperties": count(*[_type == "property"])
  }`,
};
