import { motion } from 'motion/react';
import { Book, Code2, ExternalLink, GitFork, Share2, Star } from 'lucide-react';
import { useState } from 'react';
import { formatDate } from '../../lib/utils';
import { getLanguageMetadata } from '../../constants';

export default function FeaturedRepoCard({ repo, index }) {
  const lang = getLanguageMetadata(repo.language);
  const [copied, setCopied] = useState(false);

  const handleShare = async (e) => {
    e.preventDefault();
    const shareData = {
      title: repo.name,
      text: repo.description,
      url: repo.html_url,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Error sharing:', err);
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(repo.html_url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Could not copy text:', err);
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="bg-linear-to-br from-[var(--card-bg)] to-[var(--muted-bg)]/30 border border-[var(--card-border)] p-6 rounded-2xl hover:border-[var(--accent)] transition-shadow group flex flex-col h-full shadow-sm hover:shadow-xl relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent)]/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-[var(--accent)]/10 transition-colors" />

      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-[var(--accent)]/10 rounded-xl shadow-inner">
            <Book className="w-5 h-5 text-[var(--accent)]" />
          </div>
          <div>
            <h3 className="font-bold text-lg leading-tight group-hover:text-[var(--accent)] transition-colors">
              <a href={repo.html_url} target="_blank" rel="noreferrer" className="flex items-center gap-2">
                {repo.name}
                <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span 
                className="w-2 h-2 rounded-full" 
                style={{ backgroundColor: lang.color }}
              />
              <span className="text-[10px] text-[var(--muted)] font-mono uppercase tracking-widest">{repo.language || 'Documentation'}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-grow mb-6">
        <div className="text-[10px] font-bold text-[var(--accent)] uppercase tracking-widest mb-2 opacity-80">Purpose</div>
        <p className="text-sm text-[var(--muted)] line-clamp-3 leading-relaxed">
          {repo.description || 'No description provided for this featured repository.'}
        </p>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-[var(--card-border)]/50">
        <div className="flex gap-4 text-xs font-semibold">
          <div className="flex items-center gap-1.5 text-[var(--fg)]">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            {repo.stargazers_count}
          </div>
          <div className="flex items-center gap-1.5 text-[var(--muted)]">
            <GitFork className="w-4 h-4" />
            {repo.forks_count}
          </div>
        </div>
        <span className="text-[10px] text-[var(--muted)]">Updated {formatDate(repo.updated_at)}</span>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          onClick={handleShare}
          className="flex-shrink-0 flex items-center justify-center p-2.5 bg-[var(--muted-bg)]/50 text-[var(--muted)] rounded-xl hover:bg-[var(--card-border)] hover:text-[var(--fg)] transition-all border border-[var(--card-border)] relative group/share min-w-[44px]"
          title="Share repository"
        >
          <Share2 className="w-4 h-4" />
          {copied && (
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[var(--fg)] text-[var(--bg)] text-[10px] py-1 px-2 rounded-lg font-bold shadow-lg animate-bounce">
              Copied!
            </span>
          )}
        </button>
        <a
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-[var(--fg)] text-[var(--bg)] rounded-xl font-bold text-xs uppercase tracking-widest hover:translate-y-[-2px] transition-all shadow-lg active:scale-95"
        >
          <Code2 className="w-4 h-4" />
          View Code
        </a>
      </div>
    </motion.div>
  );
}
