import { GitFork, History, Monitor, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function StatsGrid({ repos }) {
  const stats = repos.reduce((acc, repo) => ({
    stars: acc.stars + repo.stargazers_count,
    forks: acc.forks + repo.forks_count,
    watchers: acc.watchers + repo.watchers_count,
    totalSize: acc.totalSize + repo.size,
  }), { stars: 0, forks: 0, watchers: 0, totalSize: 0 });

  const items = [
    { label: 'Total Stars', value: stats.stars, icon: Star, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
    { label: 'Total Forks', value: stats.forks, icon: GitFork, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Watchers', value: stats.watchers, icon: Monitor, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { label: 'KB Processed', value: (stats.totalSize / 1024).toFixed(1), icon: History, color: 'text-green-500', bg: 'bg-green-500/10' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="p-4 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl flex flex-col items-center text-center group hover:border-[var(--accent)] transition-colors"
        >
          <div className={`p-2 rounded-xl ${item.bg} mb-3 group-hover:scale-110 transition-transform`}>
            <item.icon className={`w-5 h-5 ${item.color}`} />
          </div>
          <span className="text-2xl font-black tracking-tighter">{item.value.toLocaleString()}</span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted)] mt-1">{item.label}</span>
        </motion.div>
      ))}
    </div>
  );
}
