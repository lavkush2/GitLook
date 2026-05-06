import { motion } from 'motion/react';
import { Github, BarChart3, Star, Zap, Code2, Search } from 'lucide-react';

export default function LandingPage({ onEnter }) {
  const features = [
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Deep dive into repository growth, language distribution, and engagement metrics.'
    },
    {
      icon: Star,
      title: 'Portfolio Highlights',
      description: 'Automatically surface your best work and most impactful projects.'
    },
    {
      icon: Zap,
      title: 'Real-time Insights',
      description: 'Direct integration with GitHub API for up-to-the-minute profile statistics.'
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[var(--accent)]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[var(--accent)]/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] font-bold text-xs uppercase tracking-widest mb-8 border border-[var(--accent)]/20"
        >
          <Github className="w-4 h-4" />
          Powered by GitHub API
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-black tracking-tighter mb-6 leading-tight"
        >
          Your Developer Story, <br />
          <span className="text-[var(--accent)]">Visualized.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-[var(--muted)] mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Transform your GitHub profile into a stunning professional portfolio with advanced analytics, 
          repository highlights, and real-time insights.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={onEnter}
            className="group relative px-8 py-4 bg-[var(--fg)] text-[var(--bg)] rounded-2xl font-bold text-lg hover:translate-y-[-2px] transition-all overflow-hidden shadow-xl"
          >
            <span className="relative z-10 flex items-center gap-2">
              Get Started Now
              <Search className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-linear-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
          
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 text-left border-t border-[var(--card-border)] pt-12"
        >
          {features.map((feature, i) => (
            <div key={i} className="space-y-3 p-4 rounded-2xl hover:bg-[var(--card-bg)]/50 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[var(--accent)]/10 flex items-center justify-center">
                <feature.icon className="w-5 h-5 text-[var(--accent)]" />
              </div>
              <h3 className="font-bold text-sm tracking-tight">{feature.title}</h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.footer 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-auto pt-12 text-[10px] uppercase font-black tracking-widest text-[var(--muted)] opacity-50"
      >
        Built for the Developer Community
      </motion.footer>
    </div>
  );
}
