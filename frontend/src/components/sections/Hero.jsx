import { motion } from 'framer-motion';
import { ArrowRight, Download, Award, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-navy-deep text-white">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1571363604084-c652ecf0a106?auto=format&fit=crop&w=2200&q=80"
          alt="Infrastructure construction site"
          className="w-full h-full object-cover opacity-40"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-hero-overlay" />
        <div className="absolute inset-0 noise-overlay" />
      </div>

      <div className="relative container-page pt-24 pb-20 lg:pt-32 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          {/* Left: copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 mb-7"
            >
              <span className="inline-block h-[1px] w-10 bg-accent" />
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-gold-light">
                Government Contracts · Infrastructure · Public Works
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-[42px] sm:text-[56px] lg:text-[68px] font-semibold leading-[1.02] tracking-[-0.025em] text-balance"
            >
              Building infrastructure that
              <span className="block font-serif italic font-normal text-accent"> powers progress.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-7 text-[17px] lg:text-[18px] leading-[1.65] text-white/75 max-w-2xl"
            >
              Trusted execution partner for public infrastructure, government projects, industrial development
              and strategic construction initiatives across Bihar and Eastern India.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <Link to="/projects">
                <Button size="lg" variant="gold" className="group w-full sm:w-auto">
                  View Portfolio
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/partnerships">
                <Button size="lg" variant="outline-light" className="w-full sm:w-auto">
                  Request Partnership Discussion
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-14 grid grid-cols-3 max-w-2xl border-t border-white/10"
            >
              {[
                ['22 yrs', 'Execution record'],
                ['38', 'Districts active'],
                ['64+', 'Govt. partnerships'],
              ].map(([num, label], i) => (
                <div key={i} className={`pt-5 pr-6 ${i > 0 ? 'border-l border-white/10 pl-6' : ''}`}>
                  <div className="font-mono-num text-3xl font-semibold text-white">{num}</div>
                  <div className="text-[12px] uppercase tracking-[0.14em] text-white/55 mt-1.5">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: credentials card */}
          <div className="lg:col-span-5 lg:pl-8">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="relative bg-white/[0.04] backdrop-blur-sm border border-white/10"
            >
              <div className="absolute -top-3 left-6 px-3 py-1 bg-accent text-accent-foreground text-[10px] font-semibold tracking-[0.18em] uppercase">
                Verified Public Contractor
              </div>

              <div className="p-7 lg:p-8">
                <div className="flex items-center gap-3 pb-5 border-b border-white/10">
                  <div className="w-10 h-10 bg-accent/15 border border-accent/30 flex items-center justify-center">
                    <Award className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-white">Class-I CPWD Empanelled</p>
                    <p className="text-[11px] text-white/55 tracking-wide">Govt. of India · Central Public Works Dept.</p>
                  </div>
                </div>

                <div className="space-y-4 mt-5">
                  {[
                    ['ISO 9001:2015', 'Bureau Veritas · Quality'],
                    ['ISO 14001:2015', 'TÜV Süd · Environment'],
                    ['ISO 45001:2018', 'DNV · Safety'],
                    ['MoRTH Registered', 'Highway Contractor'],
                  ].map(([name, body], i) => (
                    <div key={i} className="flex items-start gap-3">
                      <ShieldCheck className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-[13.5px] font-medium text-white">{name}</p>
                        <p className="text-[11.5px] text-white/55 tracking-wide">{body}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-white/10">
                  <button className="group w-full flex items-center justify-between text-[12.5px] font-medium text-accent hover:text-gold-light transition-colors">
                    <span className="flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      Download Capability Statement (PDF)
                    </span>
                    <span className="text-white/50 group-hover:text-accent transition-colors">2.4 MB</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom client strip */}
      <div className="relative border-t border-white/10 bg-navy-deep/80">
        <div className="container-page py-6">
          <div className="flex flex-col md:flex-row items-start md:items-center md:justify-between gap-4">
            <span className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-white/45">
              Trusted by public agencies
            </span>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[12px] tracking-wide text-white/55">
              <span>Ministry of Road Transport</span>
              <span className="text-white/15">/</span>
              <span>NHAI</span>
              <span className="text-white/15">/</span>
              <span>Govt. of Bihar — BCD</span>
              <span className="text-white/15">/</span>
              <span>BSRDC</span>
              <span className="text-white/15">/</span>
              <span>BIADA</span>
              <span className="text-white/15">/</span>
              <span>Water Resources Dept.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
