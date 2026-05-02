'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, Bookmark, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import GlobalSearch from './GlobalSearch';

const navLinks = [
  { label: 'Top Rated', type: 'top-rated' },
  { label: 'Comedy', type: 'comedy' },
  { label: 'Horror', type: 'horror' },
  { label: 'Thriller', type: 'thriller' },
];

export default function Header() {
  const searchParams = useSearchParams();
  const activeType = searchParams.get('type');

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        isScrolled ? "glass-dark py-3" : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">

        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-8 h-8 md:w-9 md:h-9 rounded-xl overflow-hidden shadow-lg shadow-brand/20 group-hover:scale-110 transition-transform duration-300">
            <Image
              src="/favicon.ico"
              alt="CineVerse"
              fill
              className="object-contain"
              priority
            />
          </div>
          <span className="text-xl md:text-2xl font-black text-white tracking-tighter group-hover:text-brand transition-colors duration-300">
            Cine<span className="text-brand">Verse</span>
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeType === link.type;

            return (
              <Link
                key={link.label}
                href={`/?type=${link.type}`}
                className={cn(
                  "text-sm font-medium transition-all relative px-1",
                  isActive ? "text-white" : "text-text-muted hover:text-white"
                )}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="header-nav-underline"
                    className="absolute -bottom-1 left-0 w-full h-0.5 bg-brand rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-4">
          <GlobalSearch />
          <Link
            href="/watchlist"
            className="p-2 text-text-muted hover:text-white transition-colors"
            title="Watchlist"
          >
            <Bookmark size={20} />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 text-text-muted hover:text-white transition-colors"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-[280px] bg-bg-card z-[70] shadow-2xl p-6"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="text-lg font-bold text-gradient">Menu</span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-text-muted hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <nav className="flex flex-col gap-2">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 px-4 rounded-xl hover:bg-white/5 transition-colors font-medium"
                >
                  Home
                </Link>
                <div className="h-px bg-white/5 my-2" />
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={`/?type=${link.type}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "py-3 px-4 rounded-xl transition-colors font-medium",
                      activeType === link.type ? "text-brand bg-brand/10" : "text-text-muted hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="h-px bg-white/5 my-2" />
                <Link
                  href="/watchlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 px-4 rounded-xl hover:bg-white/5 transition-colors font-medium flex items-center gap-2"
                >
                  <Bookmark size={18} />
                  Watchlist
                </Link>
                <Link
                  href="/explore"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 px-4 rounded-xl hover:bg-white/5 transition-colors font-medium flex items-center gap-2"
                >
                  <Search size={18} />
                  Explore
                </Link>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
