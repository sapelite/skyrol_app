'use client';

import { activities } from '@/data/activities';
import ServiceCard from '@/components/services/ServiceCard';

export default function ActivitiesTab() {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
      {activities.map((service, i) => (
        <ServiceCard key={service.id} service={service} index={i} />
      ))}
    </div>
  );
}
