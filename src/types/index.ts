export interface Property {
  _id: string;
  _createdAt: string;
  title: string;
  slug: { current: string };
  propertyTypes?: PropertyType[] | null;
  description: string;
  galleryImages: SanityImage[];
  location: string;
  amenities?: Amenity[];
}

export type PropertyType =
  | "villa"
  | "apartment"
  | "house"
  | "penthouse"
  | "commercial"
  | "land";

export interface Amenity {
  _key?: string;
  title: string;
  description?: string;
}

export interface Agent {
  _id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  photo?: SanityImage;
}

export interface Testimonial {
  _id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  photo?: SanityImage;
}

export interface SanityImage {
  _type: "image";
  asset: { _ref: string; _type: "reference" };
  alt?: string;
}

export interface PropertyFilters {
  type?: string;
  city?: string;
}
