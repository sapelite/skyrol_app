'use client';

import Nav from '@/components/landing/Nav';
import Footer from '@/components/landing/Footer';
import { useLang } from '@/components/landing/LangContext';

const COPY = {
  en: {
    title: 'Support',
    intro: "Something gone sideways? We're here. Most messages get a reply within a couple of hours.",
    whatsApp: 'WhatsApp',
    whatsAppBody: "Fastest way to reach us. Write anytime and we'll get back to you during daylight hours (GMT+8, Bali time).",
    whatsAppCta: 'Message on WhatsApp',
    email: 'Email',
    emailBody: 'For anything less urgent like account deletion, receipts, partnerships or press.',
    emailCta: 'hello@skyrol.com',
    faq: 'Before writing',
    faqBody: 'A lot of common questions are already answered on the home page FAQ. It might save you a minute.',
    faqCta: 'Read the FAQ',
    hours: 'Hours',
    hoursBody: "Support runs 7 days a week. Urgent travel hiccup? WhatsApp us, we have someone on-call during Bali daylight hours.",
  },
  fr: {
    title: 'Support',
    intro: "Un petit souci ? On est là. La plupart des messages reçoivent une réponse en quelques heures.",
    whatsApp: 'WhatsApp',
    whatsAppBody: "Le moyen le plus rapide. Écris-nous à tout moment, on répond en journée (GMT+8, heure de Bali).",
    whatsAppCta: 'Écrire sur WhatsApp',
    email: 'Email',
    emailBody: "Pour tout ce qui n'est pas urgent comme la suppression de compte, les reçus, les partenariats ou la presse.",
    emailCta: 'hello@skyrol.com',
    faq: 'Avant de nous écrire',
    faqBody: "Beaucoup de questions courantes sont déjà traitées dans la FAQ de la page d'accueil. Ça peut te faire gagner une minute.",
    faqCta: 'Voir la FAQ',
    hours: 'Horaires',
    hoursBody: "Support disponible 7 jours sur 7. Urgence en voyage ? WhatsApp, quelqu'un est d'astreinte pendant les heures de jour à Bali.",
  },
} as const;

export default function SupportPage() {
  const { lang } = useLang();
  const c = COPY[lang];

  return (
    <>
      <Nav />
      <main className="pt-32 pb-16">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-dark-800 tracking-tight">
            {c.title}
          </h1>
          <p className="mt-4 text-lg text-dark-500">{c.intro}</p>

          <div className="mt-10 grid gap-4">
            <a
              href="https://wa.me/33600000000"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-[var(--radius-card)] bg-white border border-dark-100/70 p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-shadow flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#25D366]/10 flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366" aria-hidden>
                  <path d="M20.52 3.48A11.93 11.93 0 0 0 12 0C5.37 0 0 5.37 0 12a11.92 11.92 0 0 0 1.64 6.06L0 24l6.13-1.61A11.93 11.93 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.19-1.25-6.19-3.48-8.52z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="font-display font-bold text-xl text-dark-800">{c.whatsApp}</h2>
                <p className="mt-1 text-dark-500">{c.whatsAppBody}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-coral-500">
                  {c.whatsAppCta}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </span>
              </div>
            </a>

            <a
              href="mailto:hello@skyrol.com"
              className="group rounded-[var(--radius-card)] bg-white border border-dark-100/70 p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-shadow flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-2xl bg-coral-50 flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF3B5C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="font-display font-bold text-xl text-dark-800">{c.email}</h2>
                <p className="mt-1 text-dark-500">{c.emailBody}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-coral-500">
                  {c.emailCta}
                </span>
              </div>
            </a>

            <a
              href="/#faq"
              className="group rounded-[var(--radius-card)] bg-white border border-dark-100/70 p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-shadow flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-2xl bg-sand-200 flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <circle cx="12" cy="12" r="10" />
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="font-display font-bold text-xl text-dark-800">{c.faq}</h2>
                <p className="mt-1 text-dark-500">{c.faqBody}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-coral-500">
                  {c.faqCta}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </span>
              </div>
            </a>

            <div className="rounded-[var(--radius-card)] bg-sand-100 p-6">
              <h2 className="font-display font-bold text-xl text-dark-800">{c.hours}</h2>
              <p className="mt-2 text-dark-500">{c.hoursBody}</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
