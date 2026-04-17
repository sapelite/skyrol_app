'use client';

import LegalShell from '@/components/landing/LegalShell';
import { useLang } from '@/components/landing/LangContext';
import { termsContent } from '@/lib/legal';

export default function TermsPage() {
  const { lang } = useLang();
  const content = termsContent[lang];
  return <LegalShell title={content.title} updated={content.updated} sections={content.sections} />;
}
