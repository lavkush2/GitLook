import { motion } from 'motion/react';
import React from 'react';
import GrowthChart from './GrowthChart';
import LanguageChart from './LanguageChart';
import StatsGrid from './StatsGrid';
import ContributionGraph from './ContributionGraph';

export default function AnalyticsDashboard({ repos, user }) {
  if (!repos || repos.length === 0) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <div className="flex items-center gap-3">
        <h2 className="text-2xl font-bold tracking-tight">Developer Insights</h2>
        <div className="px-2 py-0.5 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-[10px] font-bold uppercase tracking-tighter">
          Beta
        </div>
      </div>

      <StatsGrid repos={repos} />

      {user && <ContributionGraph username={user.login} />}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="p-6 bg-[var(--card-bg)] border border-[var(--card-border)] border-t-[3px] border-t-[var(--accent)] rounded-2xl h-full flex flex-col shadow-sm relative overflow-hidden group transition-all hover:shadow-md">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-[var(--accent)]/5 blur-3xl rounded-full transition-all group-hover:bg-[var(--accent)]/10" />
            <div className="flex items-center gap-2 mb-6 relative z-10">
              <div className="w-1 h-3 bg-[var(--accent)] rounded-full" />
              <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--muted)]">Primary Technologies</h3>
            </div>
            <div className="flex-grow flex items-center">
              <LanguageChart repos={repos} />
            </div>
          </div>
        </div>
        <GrowthChart repos={repos} />
      </div>
    </motion.div>
  );
}
