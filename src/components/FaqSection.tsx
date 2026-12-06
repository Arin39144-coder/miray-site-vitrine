import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ_ITEMS = [
  {
    question: 'Comment activer MIRAY après l’installation ?',
    answer:
      'Appuyez simplement sur Alt + V depuis n’importe quel onglet de votre navigateur. L’interface MIRAY s’ouvre instantanément pour analyser la page en cours.',
  },
  {
    question: 'À quoi sert la touche Espace dans MIRAY ?',
    answer:
      'Une fois MIRAY activée, l’IA analyse votre contexte et vous indique l’action adaptée. Appuyer sur Espace permet d’utiliser MIRAY correctement et d’exécuter ce que l’IA de l’extension vous recommande.',
  },
  {
    question: 'Dois-je créer un compte pour utiliser l’extension ?',
    answer:
      'Non. MIRAY fonctionne dès l’installation sans inscription préalable ni saisie de carte bancaire.',
  },
  {
    question: 'MIRAY collecte-t-elle mon historique de navigation ?',
    answer:
      'Non. L’extension ne lit jamais vos onglets ou votre historique en arrière-plan. Elle intervient uniquement sur l’onglet actif au moment où vous appuyez sur Alt + V.',
  },
  {
    question: 'Quels navigateurs sont compatibles avec MIRAY ?',
    answer:
      'MIRAY repose sur l’architecture Manifest V3 et fonctionne sur Google Chrome, Microsoft Edge, Brave, Arc, Opera et Vivaldi.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-white/10 bg-[#090C12] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
        <div className="text-left sm:text-center">
          <p className="text-sm font-medium text-slate-400">Questions fréquentes</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
            Réponses aux questions courantes sur MIRAY
          </h2>
        </div>

        <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={item.question} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left font-display text-base sm:text-lg font-semibold text-white transition-colors hover:text-slate-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 rounded py-1"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p
                    id={panelId}
                    className="mt-3 pr-8 text-sm sm:text-base leading-relaxed text-slate-300/85"
                  >
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
