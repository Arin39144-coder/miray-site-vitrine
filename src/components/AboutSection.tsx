import { MirayLogo } from './Navbar';

export default function AboutSection() {
  const highlights = [
    {
      value: '2 touches',
      label: 'Alt + V pour activer, Espace pour suivre les instructions de l’IA',
    },
    {
      value: '< 350 ms',
      label: 'Temps médian d’analyse contextuelle sur l’onglet actif',
    },
    {
      value: '18 Mo',
      label: 'Empreinte mémoire maximale au repos dans votre navigateur',
    },
    {
      value: '100 %',
      label: 'Exécution déclenchée à la demande, sans lecture passive',
    },
  ];

  return (
    <section
      id="a-propos"
      className="border-t border-white/10 bg-[#090C12] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-slate-400">À propos de MIRAY</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Une interface d’assistance conçue pour rester invisible jusqu’à votre commande
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300/90 max-w-2xl">
              MIRAY est née d’un constat simple : la plupart des extensions surchargent le navigateur de fenêtres flottantes et de menus complexes. MIRAY adopte l’approche inverse. Elle reste silencieuse pendant votre navigation et ne s’ouvre que lorsque vous l’appelez avec{' '}
              <span className="font-mono text-white">Alt + V</span>.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-400 max-w-2xl">
              Une fois active, son intelligence embarquée lit la structure de la page et vous indique clairement la marche à suivre. Une simple pression sur{' '}
              <span className="font-mono text-white">Espace</span> permet alors d’utiliser MIRAY exactement selon les recommandations de l’IA : résumer, vérifier un formulaire ou extraire des données.
            </p>
          </div>

          {/* Right Glassmorphic Emblem Card */}
          <div className="lg:col-span-5">
            <div className="glass-surface rounded-3xl border border-white/12 p-7 sm:p-9">
              <div className="flex items-center gap-4">
                <MirayLogo className="h-14 w-14" />
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Minimalisme & Accessibilité
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-400">
                    Palette monochrome à contraste élevé
                  </p>
                </div>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-slate-300/85">
                Pensée pour la navigation au clavier et la lisibilité prolongée, MIRAY s’intègre naturellement aux navigateurs Chromium modernes sans perturber vos onglets ouverts.
              </p>

              <div className="mt-6 border-t border-white/10 pt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
                <span>Standard Manifest V3</span>
                <span aria-hidden="true">·</span>
                <span>Contraste WCAG AA+</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Quantitative Strip */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-white/10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
                {item.value}
              </span>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
