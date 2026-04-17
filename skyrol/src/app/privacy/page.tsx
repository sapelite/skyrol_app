'use client';

import LegalShell from '@/components/landing/LegalShell';
import { useLang } from '@/components/landing/LangContext';
import { privacyContent } from '@/lib/legal';

export default function PrivacyPage() {
  const { lang } = useLang();
  const content = privacyContent[lang];
  return <LegalShell title={content.title} updated={content.updated} sections={content.sections} />;
}
