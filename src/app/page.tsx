import { MainLayout } from "@/components/layout/MainLayout";
import { Hero } from "@/components/home/Hero";
import { FeaturedProperties } from "@/components/home/FeaturedProperties";
import { StatsSection } from "@/components/home/StatsSection";
import { WhyUsSection } from "@/components/home/WhyUsSection";
import { PropertyTypesSection } from "@/components/home/PropertyTypesSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CTASection } from "@/components/home/CTASection";
import { client, queries } from "@/lib/sanity";
import { Property, Testimonial } from "@/types";

export const revalidate = 60;

async function getData() {
  const [properties, testimonials] = await Promise.all([
    client.fetch<Property[]>(queries.featuredProperties).catch(() => []),
    client.fetch<Testimonial[]>(queries.testimonials).catch(() => []),
  ]);
  return { properties, testimonials };
}

export default async function HomePage() {
  const { properties, testimonials } = await getData();

  return (
    <MainLayout>
      <Hero />
      <FeaturedProperties properties={properties} />
      <PropertyTypesSection />
      <StatsSection />
      <WhyUsSection />
      <TestimonialsSection testimonials={testimonials} />
      <CTASection />
    </MainLayout>
  );
}
