import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Home as HomeIcon } from 'lucide-react';

export const PageHeader = ({ eyebrow, title, description, breadcrumbs = [], image }) => {
  return (
    <section className="relative overflow-hidden bg-navy-deep text-white">
      <div className="absolute inset-0">
        {image && (
          <img
            src={image}
            alt=""
            className="w-full h-full object-cover opacity-25"
            loading="eager"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 via-navy-deep/85 to-navy-deep" />
        <div className="absolute inset-0 grid-pattern opacity-[0.05]" />
      </div>

      <div className="relative container-page pt-16 pb-20 lg:pt-20 lg:pb-24">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-[11.5px] tracking-[0.14em] uppercase text-white/55 mb-10">
          <Link to="/" className="hover:text-accent transition-colors flex items-center gap-1.5">
            <HomeIcon className="w-3 h-3" /> Home
          </Link>
          {breadcrumbs.map((b, i) => (
            <span key={i} className="flex items-center gap-2">
              <ChevronRight className="w-3 h-3 text-white/30" />
              {b.href ? (
                <Link to={b.href} className="hover:text-accent transition-colors">
                  {b.label}
                </Link>
              ) : (
                <span className="text-accent">{b.label}</span>
              )}
            </span>
          ))}
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          {eyebrow && (
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-block h-[1px] w-10 bg-accent" />
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-gold-light">
                {eyebrow}
              </span>
            </div>
          )}
          <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-semibold leading-[1.05] tracking-tight text-balance">
            {title}
          </h1>
          {description && (
            <p className="mt-7 text-[16px] lg:text-[18px] leading-relaxed text-white/70 max-w-3xl">
              {description}
            </p>
          )}
        </motion.div>
      </div>
      <div className="h-[1px] bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
    </section>
  );
};
