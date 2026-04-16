'use client';

import { essentials } from '@/data/essentials';
import ServiceCard from '@/components/services/ServiceCard';

export default function EssentialsTab() {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
      {essentials.map((service, i) => (
        <ServiceCard key={service.id} service={service} index={i} />
      ))}
    </div>
  );
}
