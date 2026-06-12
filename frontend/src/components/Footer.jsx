import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Linkedin } from 'lucide-react';
import { projects } from '@/data/projects';

const Diamond = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" className="text-gold" aria-hidden="true">
    <path d="M12 2 L22 12 L12 22 L2 12 Z" fill="currentColor" />
  </svg>
);

export const Footer = () => (
  <footer className="bg-nav border-t border-gold/15">
    <div className="container-lux py-16">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <Diamond />
            <span className="font-display text-lg font-bold text-cream">
              DIARCH <span className="text-gold">REAL ESTATE</span>
            </span>
          </div>
          <p className="mt-4 font-body text-sm leading-relaxed text-silver">
            The luxury real estate division of Diarch Group — building Vastu-aligned legacies across Bihar.
          </p>
          <div className="mt-5 flex gap-3">
            {[Instagram, Facebook, Linkedin].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 text-gold hover:bg-gold/10 transition-colors">
                <Icon strokeWidth={1.5} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="subhead text-sm mb-5 text-gold">Quick Links</h4>
          <ul className="space-y-3 font-body text-sm text-silver">
            {[['Home', '/'], ['About', '/about'], ['Vastu Promise', '/#vastu'], ['Contact', '/contact']].map(([l, to]) => (
              <li key={l}><Link to={to} className="hover:text-gold transition-colors">{l}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="subhead text-sm mb-5 text-gold">Projects</h4>
          <ul className="space-y-3 font-body text-sm text-silver">
            {projects.slice(0, 5).map((p) => (
              <li key={p.slug}><Link to={`/projects/${p.slug}`} className="hover:text-gold transition-colors">{p.name}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="subhead text-sm mb-5 text-gold">Contact</h4>
          <ul className="space-y-4 font-body text-sm text-silver">
            <li className="flex gap-3"><MapPin strokeWidth={1.5} className="h-5 w-5 shrink-0 text-gold" /> Diarch Tower, Bailey Road, Patna, Bihar 800001</li>
            <li className="flex gap-3"><Phone strokeWidth={1.5} className="h-5 w-5 shrink-0 text-gold" /> +91 99999 99999</li>
            <li className="flex gap-3"><Mail strokeWidth={1.5} className="h-5 w-5 shrink-0 text-gold" /> connect@diarchrealestate.in</li>
          </ul>
        </div>
      </div>

      <div className="hairline my-10" />

      <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
        <p className="font-body text-xs text-silver">
          © {new Date().getFullYear()} Diarch Real Estate · A Diarch Group Company. All rights reserved.
        </p>
        <p className="font-body text-xs text-silver">
          RERA Registration: <span className="text-gold">BRERA-XXXX-XXXXX</span>
        </p>
      </div>
    </div>
  </footer>
);
