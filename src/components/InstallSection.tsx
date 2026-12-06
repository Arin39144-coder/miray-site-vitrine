import { ArrowUpRight, Chrome, Download, ShieldCheck } from 'lucide-react';

interface InstallSectionProps {
  onOpenInstall: (mode?: 'store' | 'download') => void;
}

const INSTALL_STEPS = [
  {
    step: '01.',
    title: 'Téléchargez l’extension',
    text: 'Ajoutez MIRAY depuis le store ou récupérez l’archive de déploiement local.',
  },
  {
    step: '02.',
    title: 'Épinglez l’icône MIRAY',
    text: 'Affichez MIRAY dans votre barre d’outils Chrome, Edge, Brave ou Arc.',
  },
  {
    step: '03.',
    title: 'Activez avec Alt + V',
    text: 'Ouvrez MIRAY sur n’importe quel onglet puis utilisez Espace pour agir.',
  },
];

export default function InstallSection({ onOpenInstall }: InstallSectionProps) {
  return (
    <section
      id="installation"
      className="border-t border-white/10 bg-[#07090D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl border border-white/15 glass-surface-strong px-6 py-12 sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-slate-400/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-slate-400">Installation</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Installez MIRAY en moins de dix secondes
              </h2>
              <p className="mt-4 max-w-xl text-base text-slate-300/85 leading-relaxed">
                Aucune création de compte requise. Démarrez immédiatement sur Google Chrome ou tout navigateur basé sur Chromium (Edge, Brave, Arc, Vivaldi).
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenInstall('store')}
                  className="group inline-flex min-h-[54px] items-center gap-3.5 rounded-full border border-white/25 bg-white py-2 pl-6 pr-2 text-sm sm:text-base font-semibold text-[#07090D] transition-all duration-150 hover:bg-slate-200 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Chrome className="h-5 w-5" aria-hidden="true" />
                  <span>Ajouter à Chrome</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#07090D] text-white transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4 stroke-[2.25]" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenInstall('download')}
                  className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-white/40 hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
                >
                  <Download className="h-4 w-4 text-slate-300" aria-hidden="true" />
                  <span>Télécharger le package (.json)</span>
                </button>
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="h-4 w-4 text-slate-300 shrink-0" aria-hidden="true" />
                <span>Manifest V3 vérifié · Désinstallation possible en 1 clic</span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              {INSTALL_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-white/10 bg-black/40 p-5"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-slate-400">
                      {item.step}
                    </span>
                    <h3 className="font-display text-base font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-7 text-sm leading-relaxed text-slate-300/80">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
