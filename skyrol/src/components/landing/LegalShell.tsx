'use client';

import { type ReactNode } from 'react';
import Nav from './Nav';
import Footer from './Footer';

type Section = { title: string; body: string };

type Props = {
  title: string;
  updated: string;
  sections: Section[];
  intro?: ReactNode;
};

export default function LegalShell({ title, updated, sections, intro }: Props) {
  return (
    <>
      <Nav />
      <main className="pt-32 pb-16">
        <article className="max-w-3xl mx-auto px-5 sm:px-8">
          <header className="mb-10">
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-dark-800 tracking-tight">
              {title}
            </h1>
            <p className="mt-3 text-sm text-dark-400">{updated}</p>
            {intro && <div className="mt-6 text-dark-500 leading-relaxed">{intro}</div>}
          </header>

          <div className="flex flex-col gap-8">
            {sections.map((s, i) => (
              <section key={i}>
                <h2 className="font-display font-bold text-xl text-dark-800 mb-2">{s.title}</h2>
                <p className="text-dark-500 leading-relaxed whitespace-pre-line">{s.body}</p>
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
