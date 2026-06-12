import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Calendar, Wallet, ArrowUpRight, X, Building2, Users, FileText } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { FadeUp } from '../components/common/FadeUp';
import { FEATURED_PROJECTS } from '../data/mockData';
import { Button } from '../components/ui/button';

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'roads', label: 'Roads & Highways' },
  { id: 'buildings', label: 'Government Buildings' },
  { id: 'water', label: 'Water Infrastructure' },
  { id: 'industrial', label: 'Industrial' },
  { id: 'public', label: 'Smart City & Public' },
];

const YEARS = ['all', '2024', '2023', '2022'];

export default function Projects() {
  const [cat, setCat] = useState('all');
  const [year, setYear] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    return FEATURED_PROJECTS.filter((p) => {
      const matchesCat = cat === 'all' || p.category === cat;
      const matchesYear = year === 'all' || p.year === year;
      const matchesQuery =
        !query ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.location.toLowerCase().includes(query.toLowerCase()) ||
        p.client.toLowerCase().includes(query.toLowerCase());
      return matchesCat && matchesYear && matchesQuery;
    });
  }, [cat, year, query]);

  return (
    <main data-testid="page-projects">
      <PageHeader
        eyebrow="Portfolio"
        title="A portfolio of public infrastructure, delivered."
        description="Eight verticals, 38 districts, 248+ completed projects. Browse engagements by category, year and geography."
        breadcrumbs={[{ label: 'Projects' }]}
        image="https://images.unsplash.com/photo-1529926691761-20fb82067c71?auto=format&fit=crop&w=2200&q=80"
      />

      <section className="py-12 lg:py-16 bg-background">
        <div className="container-page">
          {/* Filters */}
          <div className="bg-card border border-border p-6 lg:p-7">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-5">
                <label className="text-[11px] font-semibold tracking-[0.14em] uppercase text-muted-foreground">Search</label>
                <div className="mt-2 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    data-testid="projects-search-input"
                    type="text"
                    placeholder="Project name, location, or client"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full h-11 pl-10 pr-4 border border-border bg-background text-[13.5px] focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>
              <div className="lg:col-span-5">
                <label className="text-[11px] font-semibold tracking-[0.14em] uppercase text-muted-foreground">Category</label>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c.id}
                      data-testid={`projects-filter-${c.id}`}
                      onClick={() => setCat(c.id)}
                      className={`px-3 py-2 text-[12px] font-medium border transition-all ${
                        cat === c.id
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border text-foreground/60 hover:border-primary hover:text-primary'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-2">
                <label className="text-[11px] font-semibold tracking-[0.14em] uppercase text-muted-foreground">Year</label>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {YEARS.map((y) => (
                    <button
                      key={y}
                      data-testid={`projects-year-${y}`}
                      onClick={() => setYear(y)}
                      className={`px-3 py-2 text-[12px] font-medium border transition-all ${
                        year === y
                          ? 'border-accent bg-accent text-accent-foreground'
                          : 'border-border text-foreground/60 hover:border-accent hover:text-accent-foreground'
                      }`}
                    >
                      {y === 'all' ? 'All' : y}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Result count */}
          <div className="flex items-center justify-between mt-6 mb-4">
            <p className="text-[13px] text-muted-foreground">
              Showing <span className="text-foreground font-semibold font-mono-num">{filtered.length}</span> of{' '}
              <span className="font-mono-num">{FEATURED_PROJECTS.length}</span> featured projects
            </p>
            {(cat !== 'all' || year !== 'all' || query) && (
              <button
                onClick={() => {
                  setCat('all');
                  setYear('all');
                  setQuery('');
                }}
                className="text-[12px] text-accent hover:text-gold-deep font-medium"
              >
                Clear all filters
              </button>
            )}
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="py-24 text-center border border-dashed border-border">
              <p className="text-[14px] text-muted-foreground">No projects match your filters.</p>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence>
                {filtered.map((p, i) => (
                  <motion.article
                    layout
                    key={p.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.5, delay: i * 0.04 }}
                    onClick={() => setSelected(p)}
                    className="group bg-card border border-border flex flex-col overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-elegant hover:border-primary/30"
                    data-testid={`project-card-${p.id}`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                      <img
                        src={p.image}
                        alt={p.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/10 to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span className="inline-block px-3 py-1.5 bg-white/95 text-primary text-[10.5px] font-semibold tracking-[0.14em] uppercase">
                          {p.type}
                        </span>
                      </div>
                      <div className="absolute bottom-4 right-4 w-9 h-9 bg-accent text-accent-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-[17px] font-semibold leading-snug tracking-tight text-foreground group-hover:text-primary transition-colors">
                        {p.title}
                      </h3>
                      <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground line-clamp-2">
                        {p.scope}
                      </p>
                      <div className="mt-6 pt-5 border-t border-border grid grid-cols-3 gap-3">
                        <div>
                          <div className="flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                            <MapPin className="w-3 h-3" /> Location
                          </div>
                          <div className="text-[12.5px] font-medium text-foreground mt-1.5">{p.location}</div>
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                            <Calendar className="w-3 h-3" /> Year
                          </div>
                          <div className="text-[12.5px] font-medium text-foreground mt-1.5">{p.year}</div>
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                            <Wallet className="w-3 h-3" /> Value
                          </div>
                          <div className="text-[12.5px] font-semibold text-primary mt-1.5">{p.budget}</div>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-navy-deep/80 backdrop-blur-sm flex items-end lg:items-center justify-center p-0 lg:p-6 overflow-y-auto"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-4xl bg-card border border-border max-h-[92vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
              data-testid="project-modal"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm border border-border hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center"
                aria-label="Close"
                data-testid="project-modal-close"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="relative aspect-[21/9] overflow-hidden bg-muted">
                <img src={selected.image} alt={selected.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-10">
                  <span className="inline-block px-3 py-1.5 bg-accent text-accent-foreground text-[10.5px] font-semibold tracking-[0.14em] uppercase">
                    {selected.type}
                  </span>
                  <h2 className="mt-4 text-2xl lg:text-4xl font-semibold tracking-tight text-white text-balance">
                    {selected.title}
                  </h2>
                </div>
              </div>
              <div className="p-8 lg:p-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-8 border-b border-border">
                  {[
                    [<MapPin key="l" className="w-4 h-4" />, 'Location', selected.location],
                    [<Calendar key="y" className="w-4 h-4" />, 'Year', selected.year],
                    [<Wallet key="v" className="w-4 h-4" />, 'Contract value', selected.budget],
                    [<Users key="c" className="w-4 h-4" />, 'Client', selected.client],
                  ].map(([icon, label, value], i) => (
                    <div key={i}>
                      <div className="flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.14em] text-accent font-semibold">
                        {icon} {label}
                      </div>
                      <div className="mt-2 text-[14px] font-medium text-foreground">{value}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <h3 className="text-[11px] font-semibold tracking-[0.14em] uppercase text-muted-foreground">
                    Project Scope
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-foreground/85">{selected.scope}</p>
                </div>
                <div className="mt-8 pt-8 border-t border-border grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    [<Building2 key="d" className="w-4 h-4 text-accent" />, 'Delivery Model', 'EPC (Design–Build)'],
                    [<FileText key="c" className="w-4 h-4 text-accent" />, 'Compliance', 'ISO 9001 / 14001 / 45001'],
                    [<Users key="t" className="w-4 h-4 text-accent" />, 'Site Team', '120+ engineers & workforce'],
                  ].map(([icon, label, value], i) => (
                    <div key={i} className="bg-secondary/40 border border-border p-5">
                      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                        {icon} {label}
                      </div>
                      <div className="mt-2 text-[14px] font-semibold text-foreground">{value}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-10 flex flex-col sm:flex-row gap-3">
                  <Button variant="premium" size="lg" data-testid="project-modal-cta-partnership">
                    Discuss a similar engagement
                  </Button>
                  <Button variant="outline" size="lg" onClick={() => setSelected(null)} data-testid="project-modal-close-btn">
                    Back to portfolio
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
