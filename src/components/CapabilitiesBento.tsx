import { Eye, Keyboard, Lock, Sparkles } from 'lucide-react';

export default function CapabilitiesBento() {
  return (
    <section
      id="fonctionnalites"
      className="border-t border-white/10 bg-[#07090D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-slate-400">
            Fonctionnalités essentielles
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
            Tout ce dont vous avez besoin, piloté par deux raccourcis
          </h2>
          <p className="mt-4 text-base text-slate-300/85 leading-relaxed">
            MIRAY concentre l’analyse de page, le guidage contextuel et l’extraction structurée dans une interface vitrée légère qui respecte votre concentration.
          </p>
        </div>

        {/* Asymmetric Bento Grid (col-span-2 + col-span-1) */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* 01 - Wide Card */}
          <article className="glass-surface md:col-span-2 rounded-2xl border border-white/12 p-7 sm:p-9 flex flex-col justify-between transition-colors hover:border-white/25">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-slate-300">
                  01. Activation instantanée
                </span>
                <Keyboard className="h-5 w-5 text-slate-300" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                Appelez MIRAY à tout moment avec Alt + V
              </h3>
              <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-slate-300/85">
                Dès que l’extension est installée, pressez{' '}
                <span className="font-mono text-white">Alt + V</span> sur n’importe quel site web. MIRAY analyse immédiatement le contenu visible de l’onglet actif sans ouvrir de nouvelle fenêtre ni interrompre votre lecture.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-5 text-xs text-slate-400">
              <span>Raccourci universel Alt + V</span>
              <span aria-hidden="true">·</span>
              <span>Ouverture instantanée sans latence</span>
            </div>
          </article>

          {/* 02 - Standard Card */}
          <article className="glass-surface rounded-2xl border border-white/12 p-7 sm:p-9 flex flex-col justify-between transition-colors hover:border-white/25">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-slate-300">
                  02. Guidage intelligent
                </span>
                <Sparkles className="h-5 w-5 text-slate-300" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-white">
                Agissez avec la touche Espace
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300/85">
                Suivez facilement les instructions proposées par l’IA : une pression sur{' '}
                <span className="font-mono text-white">Espace</span> lance l’action adaptée à la page en cours.
              </p>
            </div>
            <div className="mt-8 border-t border-white/10 pt-5 text-xs text-slate-400">
              Interaction guidée pas à pas
            </div>
          </article>

          {/* 03 - Standard Card */}
          <article className="glass-surface rounded-2xl border border-white/12 p-7 sm:p-9 flex flex-col justify-between transition-colors hover:border-white/25">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-slate-300">
                  03. Confidentialité
                </span>
                <Lock className="h-5 w-5 text-slate-300" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-white">
                Zéro lecture en arrière-plan
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300/85">
                MIRAY n’enregistre jamais votre historique de navigation. Elle accède uniquement à l’onglet ouvert lorsque vous déclenchez son activation.
              </p>
            </div>
            <div className="mt-8 border-t border-white/10 pt-5 text-xs text-slate-400">
              Permissions minimales Manifest V3
            </div>
          </article>

          {/* 04 - Wide Card */}
          <article className="glass-surface md:col-span-2 rounded-2xl border border-white/12 p-7 sm:p-9 flex flex-col justify-between transition-colors hover:border-white/25">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-slate-300">
                  04. Accessibilité & Clarté
                </span>
                <Eye className="h-5 w-5 text-slate-300" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                Conçue pour le clavier, les contrastes élevés et les lecteurs d’écran
              </h3>
              <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-slate-300/85">
                Chaque panneau généré par MIRAY respecte une hiérarchie typographique nette en noir, gris bleu-acier et blanc. Synthèses d’articles, vérifications de formulaires et tableaux extraits restent lisibles en un coup d’œil.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-5 text-xs text-slate-400">
              <span>Navigation 100 % clavier</span>
              <span aria-hidden="true">·</span>
              <span>Compatibilité lecteurs d’écran</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
