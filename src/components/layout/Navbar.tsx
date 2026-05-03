"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  // Scroll-reveal only on home page; always visible on other pages
  const [isVisible, setIsVisible] = useState(!isHome);

  useEffect(() => {
    // On non-home pages, always show the navbar
    if (!isHome) {
      setIsVisible(true);
      return;
    }

    // On home page, hide initially and reveal on scroll
    setIsVisible(false);

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsVisible(currentScrollY > 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
        isVisible
          ? "translate-y-0 opacity-100"
          : "-translate-y-full opacity-0 pointer-events-none"
      )}
    >
      {/* Glassmorphism bar — dark */}
      <div className="bg-[#0d0d0d]/80 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_1px_12px_rgba(0,0,0,0.3)]">
        <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
          >
            {/* Wordmark */}
            <span className="font-questrial text-xl tracking-[0.2em] uppercase text-white group-hover:text-[#c9a84c] transition-colors duration-300">
              Diarch
            </span>
          </Link>

          {/* Desktop Nav Links — right aligned */}
          <ul className="hidden md:flex items-center gap-10">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    "relative text-[13px] font-medium tracking-[0.08em] uppercase transition-colors duration-300 group py-2",
                    pathname === href
                      ? "text-white"
                      : "text-white/50 hover:text-white"
                  )}
                >
                  {label}
                  {/* Active / hover underline */}
                  <span
                    className={cn(
                      "absolute -bottom-0.5 left-0 h-[1.5px] bg-[#c9a84c] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      pathname === href
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden relative w-10 h-10 flex items-center justify-center text-white hover:text-[#c9a84c] transition-colors duration-300"
            aria-label="Toggle menu"
          >
            <span
              className={cn(
                "absolute transition-all duration-300",
                isMenuOpen ? "opacity-0 rotate-90 scale-75" : "opacity-100 rotate-0 scale-100"
              )}
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </span>
            <span
              className={cn(
                "absolute transition-all duration-300",
                isMenuOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-75"
              )}
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </span>
          </button>
        </nav>
      </div>

      {/* Mobile menu overlay */}
      <div
        className={cn(
          "md:hidden fixed inset-0 top-[72px] bg-black/40 backdrop-blur-sm transition-opacity duration-500 z-40",
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Mobile menu panel — dark */}
      <div
        className={cn(
          "md:hidden fixed top-[72px] right-0 h-[calc(100dvh-72px)] w-full max-w-sm bg-[#0d0d0d]/95 backdrop-blur-xl z-50 border-l border-white/[0.06]",
          "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col justify-between h-full px-8 py-10">
          <div className="space-y-2">
            {navLinks.map(({ href, label }, i) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "block py-4 text-2xl font-questrial tracking-wide border-b border-white/[0.08] transition-all duration-300",
                  "transform",
                  isMenuOpen
                    ? "translate-x-0 opacity-100"
                    : "translate-x-8 opacity-0",
                  pathname === href
                    ? "text-[#c9a84c]"
                    : "text-white hover:text-[#c9a84c] hover:pl-2"
                )}
                style={{
                  transitionDelay: isMenuOpen ? `${150 + i * 75}ms` : "0ms",
                }}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Bottom branding */}
          <div
            className={cn(
              "transition-all duration-500",
              isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
            style={{ transitionDelay: isMenuOpen ? "500ms" : "0ms" }}
          >
            <div className="border-t border-white/[0.08] pt-6">
              <p className=" text-xs tracking-[0.25em] uppercase text-white/30">
                Premium Real Estate
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
