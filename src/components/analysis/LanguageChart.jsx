import React from 'react';
import { LANGUAGE_METADATA } from '../../constants';

export default function LanguageChart({ repos }) {
  const stats = repos.reduce((acc, repo) => {
    if (!repo.language) return acc;
    const existing = acc.find(s => s.name === repo.language);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({
        name: repo.language,
        value: 1,
        color: LANGUAGE_METADATA[repo.language] || '#8b949e'
      });
    }
    return acc;
  }, []).sort((a, b) => b.value - a.value).slice(0, 5);

  if (stats.length === 0) return null;

  return (
    <div id="language-chart" className="w-full">
      <div className="flex h-4 w-full rounded-full overflow-hidden mb-8 shadow-inner bg-[var(--muted-bg)]/20">
        {stats.map((stat, i) => (
          <div 
            key={i} 
            className="h-full transition-all hover:opacity-80 cursor-help" 
            style={{ 
              backgroundColor: stat.color, 
              width: `${(stat.value / repos.length) * 100}%` 
            }}
            title={`${stat.name}: ${stat.value} repos`}
          />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
        {stats.map((stat, i) => (
          <div key={i} className="flex items-center justify-between group">
            <div className="flex items-center gap-3 truncate">
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0 shadow-sm" style={{ backgroundColor: stat.color }} />
              <span className="font-bold text-xs truncate group-hover:text-[var(--accent)] transition-colors">{stat.name}</span>
            </div>
            <span className="text-[10px] font-mono text-[var(--muted)]">
              {((stat.value / repos.length) * 100).toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
