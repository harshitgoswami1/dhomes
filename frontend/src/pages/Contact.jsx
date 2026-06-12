import React, { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, Check } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { ScrollReveal } from '@/components/ScrollReveal';
import { projects } from '@/data/projects';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', project: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = () => {
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error('Please share your name and phone number.');
      return;
    }
    setSubmitted(true);
    toast.success('Enquiry received! Our team will reach out shortly.');
    setForm({ name: '', phone: '', email: '', project: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="pt-24">
      <section className="py-12 md:py-20">
        <div className="container-lux">
          <ScrollReveal className="max-w-2xl">
            <span className="eyebrow">Get in Touch</span>
            <h1 className="mt-3 font-display text-4xl font-bold text-cream sm:text-5xl">Begin Your Legacy</h1>
            <p className="mt-4 font-body text-base text-silver">
              Share your details and a relationship manager will curate Vastu-aligned options tailored to you.
            </p>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left dark panel */}
            <ScrollReveal className="lg:col-span-5">
              <div className="flex h-full flex-col rounded-2xl border border-gold/20 bg-gradient-card p-8">
                <h2 className="font-display text-2xl font-bold text-cream">Contact Details</h2>
                <p className="mt-2 font-body text-sm text-silver">We&rsquo;re available 9 AM &ndash; 8 PM, all days.</p>

                <div className="mt-8 space-y-6">
                  {[
                    { icon: MapPin, label: 'Visit Us', value: 'Diarch Tower, Bailey Road, Patna, Bihar 800001' },
                    { icon: Phone, label: 'Call Us', value: '+91 99999 99999' },
                    { icon: Mail, label: 'Email Us', value: 'connect@diarchrealestate.in' },
                  ].map((c) => (
                    <div key={c.label} className="flex gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-gold/30 bg-gold/10 text-gold">
                        <c.icon strokeWidth={1.5} className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mont text-[11px] uppercase tracking-wider text-silver">{c.label}</p>
                        <p className="mt-0.5 font-body text-sm text-cream">{c.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Button asChild variant="emeraldOutline" size="xl" className="mt-auto w-full">
                  <a href="https://wa.me/919999999999?text=Hello%20Diarch%20Real%20Estate" target="_blank" rel="noopener noreferrer">
                    <MessageCircle strokeWidth={1.5} className="h-4 w-4" /> Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </ScrollReveal>

            {/* Right form card */}
            <ScrollReveal delay={0.15} className="lg:col-span-7">
              <div className="rounded-2xl border border-border bg-surface p-8">
                <h2 className="font-display text-2xl font-bold text-cream">Send an Enquiry</h2>
                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <Label className="font-mont text-xs uppercase tracking-wider text-silver">Full Name *</Label>
                    <Input value={form.name} onChange={set('name')} placeholder="Your name" className="mt-2 h-12 bg-background border-border text-cream" />
                  </div>
                  <div>
                    <Label className="font-mont text-xs uppercase tracking-wider text-silver">Phone *</Label>
                    <Input value={form.phone} onChange={set('phone')} placeholder="+91" className="mt-2 h-12 bg-background border-border text-cream" />
                  </div>
                  <div>
                    <Label className="font-mont text-xs uppercase tracking-wider text-silver">Email</Label>
                    <Input value={form.email} onChange={set('email')} type="email" placeholder="you@email.com" className="mt-2 h-12 bg-background border-border text-cream" />
                  </div>
                  <div>
                    <Label className="font-mont text-xs uppercase tracking-wider text-silver">Project Interest</Label>
                    <Select value={form.project} onValueChange={(v) => setForm((f) => ({ ...f, project: v }))}>
                      <SelectTrigger className="mt-2 h-12 bg-background border-border text-cream">
                        <SelectValue placeholder="Select a project" />
                      </SelectTrigger>
                      <SelectContent>
                        {projects.map((p) => (
                          <SelectItem key={p.slug} value={p.slug}>{p.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="sm:col-span-2">
                    <Label className="font-mont text-xs uppercase tracking-wider text-silver">Message</Label>
                    <Textarea value={form.message} onChange={set('message')} rows={4} placeholder="Tell us what you're looking for…" className="mt-2 bg-background border-border text-cream" />
                  </div>
                </div>

                <Button onClick={handleSubmit} variant="gold" size="xl" className="mt-7 w-full sm:w-auto">
                  {submitted ? (<><Check strokeWidth={1.5} className="h-4 w-4" /> Enquiry Sent</>) : 'Send Enquiry'}
                </Button>
              </div>
            </ScrollReveal>
          </div>

          {/* Map placeholder */}
          <ScrollReveal className="mt-12">
            <div className="relative h-72 overflow-hidden rounded-2xl border border-border">
              <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, hsl(221 58% 16%), hsl(215 55% 11%))' }} />
              <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(hsl(44 54% 54% / 0.15) 1px, transparent 1px), linear-gradient(90deg, hsl(44 54% 54% / 0.15) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <MapPin strokeWidth={1.5} className="mx-auto h-10 w-10 text-gold" />
                <p className="mt-2 font-mont text-xs uppercase tracking-wider text-silver">Diarch Tower, Bailey Road, Patna · Map Placeholder</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
