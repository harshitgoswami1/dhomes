import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, ArrowUpRight } from 'lucide-react';
import { Logo } from '../brand/Logo';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Capabilities', href: '/capabilities' },
  { label: 'Partnerships', href: '/partnerships' },
  { label: 'Certifications', href: '/certifications' },
  { label: 'About', href: '/about' },
  { label: 'News', href: '/news' },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* Top utility bar */}
      <div className="hidden lg:block bg-navy-deep text-white/80 text-[12px]">
        <div className="container-page flex items-center justify-between py-2">
          <div className="flex items-center gap-6">
            <span className="tracking-wide">Government Contractor — Class-I CPWD Empanelled</span>
            <span className="text-white/30">|</span>
            <span className="tracking-wide">CIN: U45203BR2003PLC010742</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="tel:+916122500000" className="flex items-center gap-2 hover:text-accent transition-colors">
              <Phone className="w-3 h-3" /> +91 612 250 0000
            </a>
            <span className="text-white/30">|</span>
            <a href="#tender" className="hover:text-accent transition-colors tracking-wide">Active Tenders</a>
            <span className="text-white/30">|</span>
            <a href="#career" className="hover:text-accent transition-colors tracking-wide">Careers</a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-soft'
            : 'bg-background border-b border-transparent'
        }`}
      >
        <div className="container-page flex items-center justify-between h-[72px]">
          <Logo />

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                end={link.href === '/'}
                className={({ isActive }) =>
                  `relative px-3.5 py-2 text-[13.5px] font-medium tracking-tight transition-colors ${
                    isActive
                      ? 'text-primary'
                      : 'text-foreground/70 hover:text-primary'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <span className="absolute left-3.5 right-3.5 -bottom-[19px] h-[2px] bg-accent" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link to="/contact">
              <Button variant="premium" size="sm" className="group">
                Contact
                <ArrowUpRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
            </Link>
          </div>

          {/* Mobile */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button className="lg:hidden p-2 -mr-2 text-foreground" aria-label="Open menu">
                <Menu className="w-6 h-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[320px] p-0 bg-background border-l border-border">
              <div className="flex items-center justify-between p-6 border-b border-border">
                <Logo />
                <button onClick={() => setMobileOpen(false)} className="p-2 -mr-2">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-col p-4">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.href}
                    to={link.href}
                    end={link.href === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-4 py-3.5 border-b border-border/60 text-[15px] ${
                        isActive ? 'text-primary font-semibold' : 'text-foreground/80'
                      }`
                    }
                  >
                    {link.label}
                    <ChevronDown className="w-4 h-4 -rotate-90 opacity-40" />
                  </NavLink>
                ))}
                <Link to="/contact" className="mt-6">
                  <Button variant="premium" className="w-full">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
        <div className="h-[1px] bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      </header>
    </>
  );
};
