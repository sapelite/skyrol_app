'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/cartStore';
import { essentials } from '@/data/essentials';
import { activities } from '@/data/activities';
import EssentialsTab from './EssentialsTab';
import ActivitiesTab from './ActivitiesTab';

const essentialIds = new Set(essentials.map((s) => s.id));
const activityIds = new Set(activities.map((s) => s.id));

export default function ServiceTabs() {
  const [activeTab, setActiveTab] = useState<'essentials' | 'activities'>('essentials');
  const selectedServices = useCartStore((s) => s.selectedServices);
  const tabsRef = useRef<HTMLDivElement>(null);

  const essentialsCount = selectedServices.filter((id) => essentialIds.has(id)).length;
  const activitiesCount = selectedServices.filter((id) => activityIds.has(id)).length;

  const switchTab = (tab: 'essentials' | 'activities') => {
    setActiveTab(tab);
    tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const tabs = [
    { id: 'essentials' as const, label: 'The Essentials', count: essentialsCount },
    { id: 'activities' as const, label: 'The Activities', count: activitiesCount },
  ];

  return (
    <div ref={tabsRef} className="flex flex-col gap-6 scroll-mt-24">
      {/* Tab headers */}
      <div className="flex relative bg-dark-700 rounded-pill p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => switchTab(tab.id)}
            className={`
              relative flex-1 py-3 text-sm font-bold rounded-pill
              transition-colors duration-250 z-10 cursor-pointer tracking-wide
              flex items-center justify-center gap-2
              ${activeTab === tab.id ? 'text-dark-800' : 'text-dark-300 hover:text-white'}
            `}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-white rounded-pill"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>

            {/* Count badge */}
            {tab.count > 0 && (
              <motion.span
                key={tab.count}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                className={`relative z-10 w-5 h-5 rounded-full text-[10px] font-extrabold flex items-center justify-center ${
                  activeTab === tab.id
                    ? 'bg-coral-500 text-white'
                    : 'bg-white/20 text-white'
                }`}
              >
                {tab.count}
              </motion.span>
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {activeTab === 'essentials' ? <EssentialsTab /> : <ActivitiesTab />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
