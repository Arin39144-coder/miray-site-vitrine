import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenInstall: (mode?: 'store' | 'download') => void;
}

export function MirayLogo({ className = 'w-8 h-8' }: { className?: string }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-lg border border-white/20 bg-black font-display text-xs font-bold text-white ${className}`}
        aria-hidden="true"
      >
        M
      </span>
    );
  }

  return (
    <img
      src="/assets/aistudio/icon-128_fc47f8a6.png"
      alt="Logo MIRAY"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`rounded-lg object-cover ring-1 ring-white/15 ${className}`}
    />
  );
}

const NAV_LINKS = [
  { href: '#a-propos', label: 'À propos' },
  { href: '#fonctionnalites', label: 'Fonctionnalités' },
  { href: '#guide', label: 'Guide' },
  { href: '#installation', label: 'Installation' },
  { href: '#faq', label: 'FAQ' },
];

export default function Navbar({ onOpenInstall }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-white/10 bg-[#07090D]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Brand Lockup (single-line) */}
        <a
          href="#accueil"
          className="flex items-center gap-3 text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
        >
          <MirayLogo className="w-8 h-8" />
          <span className="font-display tracking-[0.06em]">MIRAY</span>
        </a>

        {/* Zone 2: Single-line navigation anchors */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((link, index) => (
            <div key={link.href} className="flex items-center gap-5 lg:gap-7">
              <a
                href={link.href}
                className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 rounded"
              >
                {link.label}
              </a>
              {index < NAV_LINKS.length - 1 && (
                <span aria-hidden="true" className="hidden lg:inline h-3.5 w-px bg-white/15" />
              )}
            </div>
          ))}
        </nav>

        {/* Zone 3: Primary action + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenInstall('store')}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/25 bg-white px-4 py-2 text-xs font-semibold text-[#07090D] transition-all duration-150 hover:bg-slate-200 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#07090D]"
          >
            <span>Installer MIRAY</span>
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.25]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'}
            className="inline-flex md:hidden items-center justify-center rounded-full border border-white/15 bg-white/5 p-2.5 text-slate-200 transition-colors hover:bg-white/10 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0A0D14]/95 backdrop-blur-xl px-4 py-4">
          <nav aria-label="Navigation mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenInstall('store');
              }}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#07090D] transition-colors hover:bg-slate-200 cursor-pointer"
            >
              <span>Installer MIRAY</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
