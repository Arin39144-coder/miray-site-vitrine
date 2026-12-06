import { useEffect, useState } from 'react';
import { CheckCircle2, Chrome, Download, ShieldCheck, X } from 'lucide-react';
import { MirayLogo } from './Navbar';
import { buildMirayManifest } from '../utils/mirayLogic';

interface InstallModalProps {
  open: boolean;
  initialMode: 'store' | 'download';
  onClose: () => void;
}

export default function InstallModal({ open, initialMode, onClose }: InstallModalProps) {
  const [step, setStep] = useState<'ready' | 'installing' | 'installed'>('ready');
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!open) return;
    setStep('ready');
    setDownloaded(false);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, initialMode, onClose]);

  if (!open) return null;

  const isChromium =
    typeof navigator !== 'undefined' &&
    /Chrome|Edg|Brave|Arc|OPR|Chromium/i.test(navigator.userAgent);

  const handleSimulatedWebStoreInstall = () => {
    setStep('installing');
    setTimeout(() => {
      setStep('installed');
    }, 750);
  };

  const handleDownloadManifestPackage = () => {
    const manifest = buildMirayManifest();
    const blob = new Blob([JSON.stringify(manifest, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'miray-manifest-v3.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setDownloaded(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div className="relative z-10 w-full max-w-lg rounded-3xl border border-white/15 glass-surface-strong p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.9)]">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <MirayLogo className="h-10 w-10" />
            <div>
              <h2
                id="install-modal-title"
                className="font-display text-xl font-bold text-white"
              >
                Installer MIRAY sur votre navigateur
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {isChromium
                  ? 'Navigateur Chromium détecté · Compatible Manifest V3'
                  : 'Compatible Google Chrome, Edge, Brave & Arc'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre d’installation"
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-4">
          {/* Option 1: Direct Guided Install */}
          <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-white">
                Ajout direct en 1 clic
              </span>
              <span className="font-mono text-xs text-slate-300">Recommandé</span>
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-300/85 leading-relaxed">
              Ajoute MIRAY à votre barre d’outils avec les raccourcis{' '}
              <span className="whitespace-nowrap font-mono text-white">Alt + V</span> et{' '}
              <span className="whitespace-nowrap font-mono text-white">Espace</span> préconfigurés.
            </p>

            <div className="mt-4">
              {step === 'ready' && (
                <button
                  type="button"
                  onClick={handleSimulatedWebStoreInstall}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#07090D] transition-colors hover:bg-slate-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Chrome className="h-4 w-4" aria-hidden="true" />
                  <span>Ajouter à Chrome maintenant</span>
                </button>
              )}

              {step === 'installing' && (
                <div className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-full bg-white/15 px-5 py-3 text-sm font-semibold text-white">
                  <span>Préparation du module Manifest V3…</span>
                </div>
              )}

              {step === 'installed' && (
                <div className="rounded-xl border border-white/20 bg-black/50 p-3.5 flex items-start gap-3">
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-white mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-xs sm:text-sm text-slate-200">
                    <p className="font-semibold text-white">
                      MIRAY prête à être utilisée
                    </p>
                    <p className="mt-1 text-slate-300/85">
                      Pressez <span className="font-mono text-white">Alt + V</span> pour activer MIRAY, puis{' '}
                      <span className="font-mono text-white">Espace</span> pour suivre les instructions de l’IA.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Option 2: Manual Developer Package */}
          <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-white">
                Téléchargement manuel (Mode développeur)
              </span>
              <span className="font-mono text-xs text-slate-400">manifest.json</span>
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-300/80 leading-relaxed">
              Téléchargez le manifeste Manifest V3 pour inspecter les permissions ou charger MIRAY dans{' '}
              <span className="font-mono text-slate-200">chrome://extensions</span>.
            </p>

            <button
              type="button"
              onClick={handleDownloadManifestPackage}
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-white/40 hover:bg-white/10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            >
              <Download className="h-4 w-4 text-slate-300" aria-hidden="true" />
              <span>
                {downloaded
                  ? 'Fichier miray-manifest-v3.json téléchargé'
                  : 'Télécharger le fichier manifeste (.json)'}
              </span>
            </button>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="h-4 w-4 text-slate-300 shrink-0" aria-hidden="true" />
          <span>Aucune donnée personnelle collectée · Désinstallation en 1 clic</span>
        </div>
      </div>
    </div>
  );
}
