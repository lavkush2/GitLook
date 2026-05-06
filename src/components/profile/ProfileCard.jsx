import { Building2, Calendar, ExternalLink, Link as LinkIcon, MapPin } from 'lucide-react';
import { formatCompactNumber, formatDate } from '../../lib/utils';

export default function ProfileCard({ user }) {
  return (
    <div id="profile-card" className="space-y-6 flex flex-col items-center sm:items-start p-2">
      {user.login === 'octocat' && (
        <div className="w-full p-3 bg-[var(--accent)]/5 border border-[var(--accent)]/20 rounded-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-1">
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
          </div>
          <p className="text-[9px] font-bold text-[var(--accent)] uppercase tracking-widest mb-1">Preview Mode</p>
          <p className="text-[11px] text-[var(--muted)] leading-snug">
            This is a preview with sample data. Search your or anyone GitHub username to see your own portfolio.
          </p>
        </div>
      )}

      <div className="relative mb-4">
        <div className="w-48 h-48 rounded-full border-4 border-[var(--card-border)] overflow-hidden bg-[var(--card-bg)] shadow-xl">
          <img
            src={user.avatar_url}
            alt={user.name || user.login}
            className="w-full h-full object-cover"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute bottom-4 right-4 bg-[var(--success)] w-5 h-5 rounded-full border-4 border-[var(--bg)]"></div>
      </div>

      <div className="text-center sm:text-left space-y-1">
        <h1 className="text-2xl font-bold text-[var(--fg)] tracking-tight">{user.name || user.login}</h1>
        <p className="text-lg text-[var(--muted)]">@{user.login}</p>
      </div>

      {user.bio && (
        <p className="text-sm text-[var(--fg)] leading-relaxed max-w-sm">
          {user.bio}
        </p>
      )}

      <div className="flex gap-4 text-sm">
        <div>
          <span className="font-semibold text-[var(--fg)]">{formatCompactNumber(user.followers)}</span>{' '}
          <span className="text-[var(--muted)]">followers</span>
        </div>
        <div>
          <span className="font-semibold text-[var(--fg)]">{formatCompactNumber(user.following)}</span>{' '}
          <span className="text-[var(--muted)]">following</span>
        </div>
      </div>

      <div className="space-y-3 w-full pt-4 border-t border-[var(--card-border)]">
        {user.location && (
          <div className="flex items-center gap-3 text-sm">
            <MapPin className="w-4 h-4 text-[var(--muted)]" />
            <span>{user.location}</span>
          </div>
        )}
        {user.blog && (
          <div className="flex items-center gap-3 text-sm">
            <LinkIcon className="w-4 h-4 text-[var(--muted)]" />
            <a 
              href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`} 
              target="_blank" 
              rel="noreferrer" 
              className="text-[var(--accent)] hover:underline truncate"
            >
              {user.blog.replace(/^https?:\/\//, '')}
            </a>
          </div>
        )}
        {user.company && (
          <div className="flex items-center gap-3 text-sm">
            <Building2 className="w-4 h-4 text-[var(--muted)]" />
            <span className="truncate">{user.company}</span>
          </div>
        )}
        <div className="flex items-center gap-3 text-sm">
          <Calendar className="w-4 h-4 text-[var(--muted)]" />
          <span>Joined {formatDate(user.created_at)}</span>
        </div>
      </div>

      <div className="pt-2 w-full">
        <a 
          href={user.html_url} 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-[var(--fg)] text-[var(--bg)] rounded-xl font-bold text-sm hover:opacity-90 transition-opacity whitespace-nowrap"
        >
          View GitHub Profile
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
