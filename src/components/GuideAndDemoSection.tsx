import { useEffect, useState } from 'react';
import { Check, Compass, Copy, FileText, Keyboard, Power, Table2 } from 'lucide-react';
import { MirayLogo } from './Navbar';
import {
  MIRAY_SCENARIOS,
  resolveShortcutAction,
  ScenarioId,
} from '../utils/mirayLogic';

interface GuideAndDemoSectionProps {
  onOpenInstall: (mode?: 'store' | 'download') => void;
}

const SHORTCUTS = [
  {
    action: 'Activer l’extension',
    shortcut: 'Alt + V',
    description: 'Active Miray une fois l’extension installée.',
  },
  {
    action: 'Utiliser l’extension',
    shortcut: 'Espace',
    description:
      'Permet d’utiliser Miray correctement, en fonction de ce que l’IA de l’extension vous dit.',
  },
];

const WORKFLOW_STEPS = [
  {
    num: '01.',
    title: 'Installez MIRAY',
    detail: 'Ajoutez l’extension à Chrome ou chargez le package en moins de 10 secondes.',
  },
  {
    num: '02.',
    title: 'Pressez Alt + V',
    detail: 'Ouvrez le panneau glassmorphique sur votre onglet actif sans changer de fenêtre.',
  },
  {
    num: '03.',
    title: 'Appuyez sur Espace',
    detail: 'Laissez l’IA analyser le contexte et exécutez l’action proposée d’une seule touche.',
  },
];

export default function GuideAndDemoSection({ onOpenInstall }: GuideAndDemoSectionProps) {
  const [activeId, setActiveId] = useState<ScenarioId>('summary');
  const [mirayActive, setMirayActive] = useState<boolean>(true);
  const [spaceExecuted, setSpaceExecuted] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  const active = MIRAY_SCENARIOS[activeId];

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const action = resolveShortcutAction(
        {
          key: e.key,
          code: e.code,
          altKey: e.altKey,
          ctrlKey: e.ctrlKey,
          metaKey: e.metaKey,
          targetTagName: target?.tagName,
        },
        mirayActive
      );

      if (action === 'TOGGLE_MIRAY') {
        e.preventDefault();
        setMirayActive((prev) => {
          const next = !prev;
          if (!next) setSpaceExecuted(false);
          return next;
        });
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [mirayActive]);

  const handleToggleMiray = () => {
    setMirayActive((prev) => {
      const next = !prev;
      if (!next) setSpaceExecuted(false);
      return next;
    });
    setCopied(false);
  };

  const handleTriggerSpace = () => {
    if (!mirayActive) {
      setMirayActive(true);
    }
    setSpaceExecuted(true);
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(active.aiResult);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section
      id="guide"
      className="border-t border-white/10 bg-[#090C12] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Heading + Scenario Tabs */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-slate-400">Guide d’utilisation</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Comment fonctionne MIRAY au quotidien
            </h2>
            <p className="mt-3 text-base text-slate-300/85 leading-relaxed">
              Testez ci-dessous l’enchaînement réel des deux raccourcis clavier directement dans un aperçu de navigateur.
            </p>
          </div>

          {/* Interactive Scenario Switcher */}
          <div
            role="tablist"
            aria-label="Scénarios de démonstration MIRAY"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-white/15 bg-[#0E131D] p-1.5"
          >
            {(Object.keys(MIRAY_SCENARIOS) as ScenarioId[]).map((id) => {
              const item = MIRAY_SCENARIOS[id];
              const isSelected = activeId === id;
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveId(id);
                    setCopied(false);
                    setSpaceExecuted(true);
                  }}
                  className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 ${
                    isSelected
                      ? 'bg-white text-[#07090D] shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {id === 'summary' && <FileText className="h-3.5 w-3.5" aria-hidden="true" />}
                  {id === 'guidance' && <Compass className="h-3.5 w-3.5" aria-hidden="true" />}
                  {id === 'extract' && <Table2 className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Step Horizontal Guide */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {WORKFLOW_STEPS.map((step) => (
            <div
              key={step.num}
              className="glass-surface rounded-2xl border border-white/10 p-6"
            >
              <span className="font-mono text-xs text-slate-400">{step.num}</span>
              <h3 className="mt-2 font-display text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
                {step.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Shortcuts Reference Table (Responsive mobile list + desktop table) */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-white/12 glass-surface">
          <div className="border-b border-white/10 px-6 py-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-semibold text-white">
              Raccourcis clavier essentiels
            </h3>
            <span className="text-xs text-slate-400">Compatibles Windows, macOS & Linux</span>
          </div>

          {/* Mobile clean stacked layout */}
          <div className="divide-y divide-white/10 sm:hidden">
            {SHORTCUTS.map((row) => (
              <div key={row.shortcut} className="p-5 space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium text-sm text-white">{row.action}</span>
                  <kbd className="whitespace-nowrap rounded-md border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-xs font-semibold text-white">
                    {row.shortcut}
                  </kbd>
                </div>
                <p className="text-sm text-slate-300/90 leading-relaxed">
                  {row.description}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop semantic table */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs text-slate-400">
                  <th scope="col" className="px-6 py-3.5 font-medium">
                    Action
                  </th>
                  <th scope="col" className="px-6 py-3.5 font-medium">
                    Raccourci
                  </th>
                  <th scope="col" className="px-6 py-3.5 font-medium">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {SHORTCUTS.map((row) => (
                  <tr key={row.shortcut} className="hover:bg-white/[0.03] transition-colors">
                    <td className="px-6 py-4 font-medium text-white whitespace-nowrap">
                      {row.action}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <kbd className="whitespace-nowrap rounded-md border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-xs font-semibold text-white">
                        {row.shortcut}
                      </kbd>
                    </td>
                    <td className="px-6 py-4 text-slate-300/90 leading-relaxed">
                      {row.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Interactive Browser Simulator + MIRAY Glassmorphic Side Panel */}
        <div
          tabIndex={0}
          onKeyDown={(e) => {
            if ((e.key === ' ' || e.code === 'Space') && mirayActive) {
              e.preventDefault();
              handleTriggerSpace();
            }
          }}
          aria-label="Simulateur interactif de l’extension MIRAY. Utilisez Alt + V pour activer ou désactiver, puis Espace pour exécuter l’action."
          className="mt-8 overflow-hidden rounded-2xl border border-white/15 bg-[#0C1018] shadow-[0_24px_80px_rgba(0,0,0,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
        >
          {/* Browser Chrome Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#080B10] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
            </div>

            <div className="flex-1 min-w-[200px] max-w-xl rounded-lg border border-white/10 bg-[#121722] px-3.5 py-1.5 text-xs font-mono text-slate-300 truncate">
              https://{active.url}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleMiray}
                aria-pressed={mirayActive}
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 ${
                  mirayActive
                    ? 'border-white/30 bg-white text-[#07090D]'
                    : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Power className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{mirayActive ? 'MIRAY actif (Alt + V)' : 'Activer (Alt + V)'}</span>
              </button>
            </div>
          </div>

          {/* 2-Column Split: Active Web Page + MIRAY Glass Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Active Web Page */}
            <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-white/10 p-6 sm:p-8 flex flex-col justify-between bg-[#0B0F17]">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>Onglet actif</span>
                  <span aria-hidden="true">·</span>
                  <span>Contexte analysable</span>
                </div>
                <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold text-white leading-snug">
                  {active.pageTitle}
                </h3>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300/85">
                  {active.pageExcerpt}
                </p>

                <div className="mt-6 space-y-2.5" aria-hidden="true">
                  <div className="h-2.5 w-full rounded bg-slate-800/80" />
                  <div className="h-2.5 w-11/12 rounded bg-slate-800/65" />
                  <div className="h-2.5 w-4/5 rounded bg-slate-800/50" />
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <Keyboard className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>
                    Raccourcis : <strong className="whitespace-nowrap text-slate-200">Alt + V</strong> puis{' '}
                    <strong className="whitespace-nowrap text-slate-200">Espace</strong>
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => onOpenInstall('store')}
                  className="font-medium text-white hover:text-slate-300 transition-colors cursor-pointer"
                >
                  Installer sur votre navigateur →
                </button>
              </div>
            </div>

            {/* MIRAY Side Panel */}
            <div className="lg:col-span-5 glass-surface-strong p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <MirayLogo className="h-6 w-6" />
                    <span className="font-display text-sm font-semibold text-white">
                      MIRAY · Panneau IA
                    </span>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-slate-400">
                    {mirayActive ? active.latency : 'En veille'}
                  </span>
                </div>

                {!mirayActive ? (
                  <div className="mt-6 rounded-xl border border-white/10 bg-black/40 p-5 text-sm text-slate-300">
                    <p className="font-semibold text-white">Extension en veille</p>
                    <p className="mt-2 leading-relaxed text-slate-400">
                      MIRAY n’analyse pas cette page tant que vous ne l’activez pas. Pressez{' '}
                      <kbd className="rounded border border-white/20 bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">
                        Alt + V
                      </kbd>{' '}
                      ou cliquez sur le bouton ci-dessous.
                    </p>
                    <button
                      type="button"
                      onClick={handleToggleMiray}
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#07090D] transition-colors hover:bg-slate-200 cursor-pointer"
                    >
                      <span>Activer MIRAY (Alt + V)</span>
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mt-5 rounded-xl border border-white/12 bg-white/[0.04] p-4">
                      <p className="text-xs font-medium text-slate-400">
                        Instruction de l’IA
                      </p>
                      <p className="mt-1.5 text-sm text-slate-100 leading-relaxed">
                        {active.aiPrompt}
                      </p>
                    </div>

                    {spaceExecuted ? (
                      <pre
                        data-testid="miray-demo-output"
                        className="mt-4 whitespace-pre-wrap rounded-xl border border-white/15 bg-black/50 p-4 font-sans text-sm leading-relaxed text-slate-100"
                      >
                        {active.aiResult}
                      </pre>
                    ) : (
                      <div className="mt-4 rounded-xl border border-dashed border-white/15 bg-black/25 p-5 text-sm text-slate-400">
                        En attente de votre validation. Appuyez sur{' '}
                        <kbd className="rounded border border-white/20 bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">
                          Espace
                        </kbd>{' '}
                        pour lancer « {active.spaceInstruction} ».
                      </div>
                    )}
                  </>
                )}
              </div>

              {mirayActive && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleTriggerSpace}
                    className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#07090D] transition-colors hover:bg-slate-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Exécuter avec Espace</span>
                  </button>

                  {spaceExecuted && (
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-slate-100 transition-colors hover:border-white/35 hover:bg-white/10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                          <span>Copié</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
                          <span>Copier le résultat</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
