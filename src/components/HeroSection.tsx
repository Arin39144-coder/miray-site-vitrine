import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import { MirayLogo } from './Navbar';

interface HeroSectionProps {
  onOpenInstall: (mode?: 'store' | 'download') => void;
}

export default function HeroSection({ onOpenInstall }: HeroSectionProps) {
  return (
    <section
      id="accueil"
      className="relative min-h-[92vh] lg:min-h-screen w-full overflow-hidden bg-[#07090D] pt-16 flex flex-col justify-between"
    >
      {/* Futuristic Monochrome Orbital & Slate-Blue Atmosphere inspired by the reference design */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Radial slate/blue-grey nebula & obsidian canvas */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 74% 38%, rgba(148, 163, 184, 0.16) 0%, rgba(51, 65, 85, 0.08) 38%, transparent 65%), radial-gradient(circle at 22% 65%, rgba(100, 116, 139, 0.12) 0%, transparent 55%), linear-gradient(180deg, #07090D 0%, #0C1018 60%, #07090D 100%)',
          }}
        />

        {/* Subtle geometric orbital rings (hairline SVG) */}
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full opacity-55"
          preserveAspectRatio="xMidYMid slice"
        >
          <ellipse
            cx="760"
            cy="440"
            rx="620"
            ry="290"
            transform="rotate(-11 760 440)"
            stroke="rgba(226, 232, 240, 0.14)"
            strokeWidth="1"
          />
          <circle
            cx="1090"
            cy="350"
            r="260"
            stroke="rgba(148, 163, 184, 0.14)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <circle
            cx="260"
            cy="240"
            r="96"
            fill="url(#mirayOrb)"
            fillOpacity="0.45"
          />
          <circle
            cx="1110"
            cy="370"
            r="210"
            fill="url(#mirayPlanet)"
            fillOpacity="0.65"
          />
          {/* 4-point crisp crosshair stars */}
          <path
            d="M1320 170L1324 188L1342 192L1324 196L1320 214L1316 196L1298 192L1316 188L1320 170Z"
            fill="rgba(241, 245, 249, 0.8)"
          />
          <path
            d="M84 430L86.5 440L96.5 442.5L86.5 445L84 455L81.5 445L71.5 442.5L81.5 440L84 430Z"
            fill="rgba(203, 213, 225, 0.5)"
          />
          <defs>
            <radialGradient
              id="mirayOrb"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(230 210) rotate(50) scale(130)"
            >
              <stop stopColor="#E2E8F0" stopOpacity="0.45" />
              <stop offset="0.55" stopColor="#475569" stopOpacity="0.22" />
              <stop offset="1" stopColor="#07090D" stopOpacity="0" />
            </radialGradient>
            <radialGradient
              id="mirayPlanet"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(1030 290) rotate(45) scale(300)"
            >
              <stop stopColor="#CBD5E1" stopOpacity="0.32" />
              <stop offset="0.5" stopColor="#334155" stopOpacity="0.24" />
              <stop offset="1" stopColor="#07090D" stopOpacity="0.92" />
            </radialGradient>
          </defs>
        </svg>

        {/* Bottom fade into next section */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#07090D] to-transparent" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Primary Statement */}
          <div className="lg:col-span-7">
            <p className="mb-4 text-xs sm:text-sm font-medium tracking-wide text-slate-300">
              Extension navigateur IA · Pilotée au clavier sans friction
            </p>

            <h1
              className="font-display font-extrabold tracking-tight text-white leading-[0.98] text-balance"
              style={{ fontSize: 'clamp(3rem, 6.2vw, 5.25rem)' }}
            >
              NAVIGUEZ PLUS LOIN AVEC{' '}
              <span className="text-slate-300">MIRAY</span>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-300/90">
              Une extension minimaliste conçue pour comprendre vos pages, vous guider étape par étape et exécuter ce que l’IA vous recommande avec seulement deux touches :{' '}
              <kbd className="whitespace-nowrap rounded border border-white/20 bg-white/10 px-1.5 py-0.5 font-mono text-sm text-white">
                Alt + V
              </kbd>{' '}
              et{' '}
              <kbd className="whitespace-nowrap rounded border border-white/20 bg-white/10 px-1.5 py-0.5 font-mono text-sm text-white">
                Espace
              </kbd>
              .
            </p>

            {/* Primary CTA Row */}
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onOpenInstall('store')}
                className="group inline-flex min-h-[54px] items-center gap-4 rounded-full border border-white/25 bg-white py-2 pl-6 pr-2 text-sm sm:text-base font-semibold text-[#07090D] shadow-[0_0_40px_rgba(226,232,240,0.16)] transition-all duration-200 hover:bg-slate-200 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#07090D]"
              >
                <span>Installer l’extension</span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#07090D] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4 stroke-[2.25]" aria-hidden="true" />
                </span>
              </button>

              <a
                href="#guide"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-200 backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
              >
                <Play className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
                <span>Voir le fonctionnement</span>
              </a>
            </div>

            {/* Clean Unboxed Metadata Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-slate-400">
              <span>Architecture Manifest V3</span>
              <span aria-hidden="true">·</span>
              <span>Chrome, Edge, Brave & Arc</span>
              <span aria-hidden="true">·</span>
              <span>Zéro collecte en arrière-plan</span>
            </div>
          </div>

          {/* Right Column: Glassmorphic MIRAY Command Preview */}
          <div className="lg:col-span-5">
            <div className="glass-surface-strong rounded-3xl border border-white/15 p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-3.5">
                  <MirayLogo className="h-11 w-11" />
                  <div>
                    <p className="font-display text-base font-bold tracking-wide text-white">
                      MIRAY Assistant
                    </p>
                    <p className="text-xs text-slate-400">
                      Interface contextuelle de navigation
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-slate-300">Prêt</span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-slate-300">
                      Activer l’extension
                    </span>
                    <kbd className="rounded-md border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-xs font-semibold text-white">
                      Alt + V
                    </kbd>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    Active Miray une fois l’extension installée sur n’importe quel onglet.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-slate-300">
                      Utiliser l’extension
                    </span>
                    <kbd className="rounded-md border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-xs font-semibold text-white">
                      Espace
                    </kbd>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    Permet d’utiliser Miray correctement, en fonction de ce que l’IA de l’extension vous dit.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-slate-400">
                <span>Mode clavier intégral</span>
                <a
                  href="#guide"
                  className="font-medium text-white transition-colors hover:text-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 rounded"
                >
                  Essayer la simulation →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Bar echoing the reference layout */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-4 pb-8 pt-2 sm:px-6 lg:px-10">
        <a
          href="#a-propos"
          className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-300 transition-colors hover:text-white whitespace-nowrap shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
        >
          <ArrowDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
          <span>Découvrir MIRAY</span>
        </a>

        <div className="flex items-center gap-5 text-xs font-medium text-slate-400">
          <span>Analyser</span>
          <span aria-hidden="true">·</span>
          <span>Guider</span>
          <span aria-hidden="true">·</span>
          <span>Agir</span>
        </div>
      </div>
    </section>
  );
}
