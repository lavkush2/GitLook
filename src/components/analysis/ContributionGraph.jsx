import { motion } from 'motion/react';

export default function ContributionGraph({ username }) {
  if (!username) return null;

  // Using GitHub's authentic palettes
  const lightUrl = `https://ghchart.rshah.org/216e39/${username}`;
  const darkUrl = `https://ghchart.rshah.org/39d353/${username}`;

  return (
    <div className="p-6 bg-[var(--card-bg)] border border-[var(--card-border)] border-t-[3px] border-t-[var(--success)] rounded-2xl overflow-hidden shadow-sm relative group transition-all hover:shadow-md">
      {/* Decorative glow */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-[var(--success)]/5 blur-3xl rounded-full transition-all group-hover:bg-[var(--success)]/10" />
      
      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-1 h-3 bg-[var(--success)] rounded-full" />
          <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--muted)]">Annual Contributions</h3>
        </div>
        <span className="text-[10px] font-mono text-[var(--success)] font-bold uppercase tracking-tighter bg-[var(--success)]/10 px-2 py-0.5 rounded-full">Activity Heatmap</span>
      </div>
      
      <div className="relative w-full overflow-x-auto pb-2">
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="min-w-[700px] sm:min-w-0"
        >
          {/* Light Mode Graph */}
          <img 
            src={lightUrl} 
            alt={`${username}'s contribution graph`}
            className="w-full h-auto block dark:hidden"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(e) => e.currentTarget.style.display = 'none'}
          />
          {/* Dark Mode Graph - uses inversion for text readability and hue-rotation to restore green colors */}
          <img 
            src={darkUrl} 
            alt={`${username}'s contribution graph`}
            className="w-full h-auto hidden dark:block dark:invert dark:hue-rotate-180 brightness-110"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(e) => e.currentTarget.style.display = 'none'}
          />
        </motion.div>
      </div>
      
      <div className="mt-4 flex items-center justify-end gap-4 text-[9px] font-bold text-[var(--muted)] uppercase tracking-tighter relative z-10">
        <div className="flex items-center gap-2 group/legend">
          <span className="opacity-70 group-hover/legend:text-[var(--success)] transition-colors">Less Activity</span>
          <div className="flex gap-1 mx-1 p-1 bg-[var(--muted-bg)]/30 rounded-md border border-[var(--card-border)]/50">
            <div className="w-2.5 h-2.5 rounded-xs bg-[#ebedf0] dark:bg-[#161b22] shadow-sm" />
            <div className="w-2.5 h-2.5 rounded-xs bg-[#9be9a8] dark:bg-[#0e4429] shadow-sm transform hover:scale-125 transition-transform cursor-help" />
            <div className="w-2.5 h-2.5 rounded-xs bg-[#40c463] dark:bg-[#006d32] shadow-sm transform hover:scale-125 transition-transform cursor-help" />
            <div className="w-2.5 h-2.5 rounded-xs bg-[#30a14e] dark:bg-[#26a641] shadow-sm transform hover:scale-125 transition-transform cursor-help" />
            <div className="w-2.5 h-2.5 rounded-xs bg-[#216e39] dark:bg-[#39d353] shadow-sm transform hover:scale-125 transition-transform cursor-help" />
          </div>
          <span className="opacity-70 group-hover/legend:text-[var(--success)] transition-colors">More Activity</span>
        </div>
      </div>
    </div>
  );
}
