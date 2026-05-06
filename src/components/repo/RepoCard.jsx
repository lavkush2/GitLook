import { motion } from 'motion/react';
import { Book, ChevronDown, ChevronUp, Code2, GitFork, Share2, Star } from 'lucide-react';
import { useState } from 'react';
import { formatDate } from '../../lib/utils';
import { getLanguageMetadata } from '../../constants';

export default function RepoCard({ repo, index }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const description = repo.description || 'No description provided.';
  const shouldTruncate = description.length > 120;
  const displayDescription = shouldTruncate && !isExpanded 
    ? `${description.slice(0, 120)}...` 
    : description;

  const lang = getLanguageMetadata(repo.language);
  const [copied, setCopied] = useState(false);

  const handleShare = async (e) => {
    e.preventDefault();
    const shareData = {
      title: repo.name,
      text: repo.description || `Check out ${repo.name} on GitHub`,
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
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: (index % 10) * 0.05 }}
      id={`repo-${repo.id}`} 
      className="bg-[var(--card-bg)] border border-[var(--card-border)] p-5 rounded-xl hover:border-[var(--accent)]/30 hover:scale-[1.015] hover:shadow-xl transition-all duration-300 group shadow-sm"
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <Book className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors" />
          <h3 className="text-lg font-bold">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--accent)] hover:underline flex items-center gap-1.5"
            >
              {repo.name}
            </a>
          </h3>
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-[var(--muted-bg)]/50 border border-[var(--card-border)] text-[var(--muted)] font-bold uppercase tracking-tighter">
            {repo.visibility}
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs text-[var(--muted)]">
          <span className="flex items-center gap-1 hover:text-yellow-500 transition-colors">
            <Star className="w-3.5 h-3.5" /> {repo.stargazers_count}
          </span>
          <span className="flex items-center gap-1 hover:text-[var(--fg)] transition-colors">
            <GitFork className="w-3.5 h-3.5" /> {repo.forks_count}
          </span>
        </div>
      </div>
      
      <div className="mb-4">
        <p className="text-sm text-[var(--muted)] leading-relaxed">
          {displayDescription}
        </p>
        {shouldTruncate && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-[var(--accent)] text-xs font-semibold hover:underline mt-1 flex items-center gap-1"
          >
            {isExpanded ? (
              <>Show less <ChevronUp className="w-3 h-3" /></>
            ) : (
              <>Read more <ChevronDown className="w-3 h-3" /></>
            )}
          </button>
        )}
      </div>
      
      <div className="flex items-center gap-4 text-xs">
        {repo.language && (
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-widest text-[var(--muted)] text-[9px]">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: lang.color }} />
            <span>{repo.language}</span>
          </div>
        )}
        <span className="text-[var(--muted)] text-[9px] font-bold uppercase tracking-widest">Updated {formatDate(repo.updated_at)}</span>
        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--muted-bg)]/50 text-[var(--muted)] rounded-lg font-bold text-[10px] uppercase hover:bg-[var(--accent)] hover:text-white hover:scale-105 transition-all border border-[var(--card-border)] relative shadow-sm hover:shadow-md active:scale-95"
            title="Share repository"
          >
            <Share2 className="w-3 h-3" />
            {copied ? 'Copied!' : 'Share'}
          </button>
          <a
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--accent)]/10 text-[var(--accent)] rounded-lg font-bold text-[10px] uppercase hover:bg-[var(--accent)] hover:text-white hover:scale-105 transition-all border border-[var(--accent)]/20 shadow-sm hover:shadow-md active:scale-95"
          >
            <Code2 className="w-3 h-3" />
            View Code
          </a>
        </div>
      </div>
    </motion.div>
  );
}
