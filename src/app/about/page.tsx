import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MainLayout } from "@/components/layout/MainLayout";
import { client, queries, urlFor } from "@/lib/sanity";
import { Agent } from "@/types";
import { CheckCircle2, Phone, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Dhomes — our story, mission, and the expert team behind your dream home.",
};

export const revalidate = 3600;

const values = [
  {
    title: "Integrity First",
    description: "Transparent dealings, honest pricing, and no hidden surprises.",
  },
  {
    title: "Client-Centered",
    description: "Your needs drive every decision we make.",
  },
  {
    title: "Market Expertise",
    description: "Deep local knowledge spanning 15+ years across premium markets.",
  },
  {
    title: "Premium Standards",
    description: "We curate only exceptional properties that meet our high bar.",
  },
];

export default async function AboutPage() {
  const agents = await client.fetch<Agent[]>(queries.agents).catch(() => []);

  return (
    <MainLayout>
      {/* Hero */}
      <div className="relative bg-[#0a0a0a] pt-40 pb-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1800&q=80')",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-6">
          <span className="text-xs tracking-[0.3em] uppercase text-[#c9a84c] font-medium mb-4 block">
            Our Story
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-light text-white leading-tight max-w-3xl">
            Redefining the Real Estate Experience
          </h1>
        </div>
      </div>

      {/* Mission */}
      <section className="py-24 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-xs tracking-[0.3em] uppercase text-[#c9a84c] font-medium mb-4 block">
                Who We Are
              </span>
              <h2 className="font-display text-4xl font-semibold text-white leading-tight mb-6">
                More Than a Real Estate Agency
              </h2>
              <p className="text-white/50 leading-relaxed mb-5">
                Founded in 2009, Dhomes was built on a simple belief: finding your home should be
                as exceptional as the home itself. We&apos;ve grown from a boutique agency into a
                trusted name in premium real estate — but our commitment to personalized service
                has never wavered.
              </p>
              <p className="text-white/50 leading-relaxed mb-8">
                Our team of dedicated agents brings together deep market insight, genuine care, and
                an unwavering commitment to your satisfaction. Whether you&apos;re buying your first
                home or expanding an investment portfolio, we deliver results that exceed expectations.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Licensed and accredited real estate professionals",
                  "Exclusive access to off-market premium listings",
                  "Dedicated agent from first viewing to final handover",
                  "Post-purchase support and property management",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/80">
                    <CheckCircle2 className="w-5 h-5 text-[#c9a84c] shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#c9a84c] hover:bg-[#a8882a] text-white text-sm font-medium tracking-wide transition-all duration-300"
              >
                Get in Touch
              </Link>
            </div>

            <div className="relative">
              <div className="relative h-[500px] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&q=80"
                  alt="Dhomes team"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-36 h-36 border-2 border-[#c9a84c] -z-10" />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#1a1a1a] -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-xs tracking-[0.3em] uppercase text-[#c9a84c] font-medium mb-3 block">
              What We Stand For
            </span>
            <h2 className="font-display text-4xl font-semibold text-white">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map(({ title, description }) => (
              <div key={title} className="bg-[#141414] p-8 border border-white/[0.06] group hover:shadow-lg hover:shadow-black/20 transition-shadow duration-300">
                <div className="w-10 h-0.5 bg-[#c9a84c] mb-5" />
                <h3 className="font-display text-xl font-semibold text-white mb-3">{title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      {agents.length > 0 && (
        <section className="py-24 bg-[#0d0d0d]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-14">
              <span className="text-xs tracking-[0.3em] uppercase text-[#c9a84c] font-medium mb-3 block">
                The Experts
              </span>
              <h2 className="font-display text-4xl font-semibold text-white">Meet Our Team</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {agents.map((agent) => (
                <div key={agent._id} className="group text-center">
                  <div className="relative h-72 mb-5 overflow-hidden">
                    {agent.photo ? (
                      <Image
                        src={urlFor(agent.photo).width(600).height(700).fit("crop").url()}
                        alt={agent.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#1a1a1a] flex items-center justify-center">
                        <span className="font-display text-5xl text-[#c9a84c]">{agent.name[0]}</span>
                      </div>
                    )}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white">{agent.name}</h3>
                  <p className="text-sm text-[#c9a84c] mb-3">{agent.role}</p>
                  <div className="flex items-center justify-center gap-4">
                    {agent.phone && (
                      <a href={`tel:${agent.phone}`} className="text-white/40 hover:text-[#c9a84c] transition-colors">
                        <Phone className="w-4 h-4" />
                      </a>
                    )}
                    {agent.email && (
                      <a href={`mailto:${agent.email}`} className="text-white/40 hover:text-[#c9a84c] transition-colors">
                        <Mail className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </MainLayout>
  );
}
