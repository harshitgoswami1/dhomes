import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { ContactForm } from "@/components/ContactForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the Dhomes team. We're ready to help you find your perfect property.",
};

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["123 Luxury Lane", "Beverly Hills, CA 90210"],
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+1 (555) 123-4567", "+1 (555) 987-6543"],
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["hello@dhomes.com", "sales@dhomes.com"],
  },
  {
    icon: Clock,
    title: "Working Hours",
    lines: ["Mon – Fri: 9am – 7pm", "Sat – Sun: 10am – 5pm"],
  },
];

export default function ContactPage() {
  return (
    <MainLayout>
      {/* Header */}
      <div className="bg-[#0a0a0a] pt-40 pb-24 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1800&q=80')",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-6">
          <span className="text-xs tracking-[0.3em] uppercase text-[#c9a84c] font-medium mb-4 block">
            Reach Out
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-semibold text-white leading-tight">
            Let&apos;s Talk
          </h1>
          <p className="text-white/50 mt-4 max-w-xl">
            Our team of property experts is ready to assist. Send us a message and we&apos;ll
            respond within one business day.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            {contactInfo.map(({ icon: Icon, title, lines }) => (
              <div key={title} className="flex items-start gap-4">
                <div className="w-11 h-11 border border-white/[0.08] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#c9a84c]" />
                </div>
                <div>
                  <h3 className="font-medium text-white mb-1">{title}</h3>
                  {lines.map((line) => (
                    <p key={line} className="text-sm text-white/50">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div className="relative h-56 bg-[#141414] border border-white/[0.06] overflow-hidden mt-4">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-40"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1569336415962-a4bd9f69c03a?w=800&q=60')",
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-[#1a1a1a]/90 backdrop-blur-sm px-4 py-2 text-xs font-medium text-white flex items-center gap-2 border border-white/[0.08]">
                  <MapPin className="w-3.5 h-3.5 text-[#c9a84c]" />
                  Beverly Hills, CA
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-3xl font-semibold text-white mb-8">
              Send us a Message
            </h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
