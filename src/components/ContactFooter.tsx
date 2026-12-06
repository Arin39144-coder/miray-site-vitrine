import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { MirayLogo } from './Navbar';
import {
  ContactFormErrors,
  validateContactForm,
} from '../utils/mirayLogic';

interface ContactFooterProps {
  onOpenInstall: (mode?: 'store' | 'download') => void;
}

export default function ContactFooter({ onOpenInstall }: ContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateContactForm({ name, email, message });

    if (!result.valid) {
      setErrors(result.errors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <>
      {/* Contact Section */}
      <section
        id="contact"
        className="border-t border-white/10 bg-[#07090D] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-slate-400">Contact & Support</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Une question technique ou un retour sur MIRAY ?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300/85">
                Notre équipe répond sous 24 heures ouvrées pour toute demande liée au déploiement, à l’accessibilité ou à la compatibilité navigateur.
              </p>

              <div className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm text-slate-300">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                  <a
                    href="mailto:support@miray-extension.fr"
                    className="hover:text-white transition-colors"
                  >
                    support@miray-extension.fr
                  </a>
                </div>
                <p className="text-xs text-slate-400">
                  Support francophone · Assistance accessibilité clavier & lecteurs d’écran
                </p>
              </div>
            </div>

            {/* Right Glassmorphic Contact Form */}
            <div className="lg:col-span-7">
              <div className="glass-surface rounded-3xl border border-white/12 p-6 sm:p-8">
                {submitted ? (
                  <div
                    role="status"
                    className="rounded-2xl border border-white/15 bg-black/40 p-6 flex items-start gap-4"
                  >
                    <CheckCircle2
                      className="h-6 w-6 text-white shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        Message transmis avec succès
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-300/85 leading-relaxed">
                        Merci pour votre message. Nous vous répondrons dans les plus brefs délais à l’adresse indiquée.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-4 inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/10 cursor-pointer"
                      >
                        Envoyer un autre message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-slate-300 mb-2"
                        >
                          Nom complet
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Camille Laurent"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                          className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            role="alert"
                            className="mt-1.5 text-xs text-rose-300"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-slate-300 mb-2"
                        >
                          Adresse e-mail
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="camille@exemple.fr"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            role="alert"
                            className="mt-1.5 text-xs text-rose-300"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-slate-300 mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Précisez votre question ou besoin d’accompagnement..."
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : undefined}
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          role="alert"
                          className="mt-1.5 text-xs text-rose-300"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#07090D] transition-colors hover:bg-slate-200 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Envoyer le message</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-white/10 bg-[#050609] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-10">
          <div className="flex items-center gap-3">
            <MirayLogo className="h-6 w-6" />
            <span className="font-display text-sm font-bold tracking-[0.06em] text-white">
              MIRAY
            </span>
            <span className="text-xs text-slate-600">·</span>
            <span className="text-xs text-slate-400">
              © 2026 MIRAY. Extension navigateur indépendante.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
            <a href="#a-propos" className="hover:text-white transition-colors">
              À propos
            </a>
            <a href="#fonctionnalites" className="hover:text-white transition-colors">
              Fonctionnalités
            </a>
            <a href="#guide" className="hover:text-white transition-colors">
              Guide
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
            <button
              type="button"
              onClick={() => onOpenInstall('download')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Télécharger
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
