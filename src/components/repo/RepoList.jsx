import { ArrowUpDown, Search as SearchIcon } from 'lucide-react';
import { useState } from 'react';
import RepoCard from './RepoCard';

export default function RepoList({ repos }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('updated');
  const [filterLanguage, setFilterLanguage] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [visibleCount, setVisibleCount] = useState(10);

  const languages = Array.from(new Set(repos.map(r => r.language).filter(Boolean)));

  const filteredRepos = repos
    .filter(repo => {
      const matchesSearch = repo.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLanguage = filterLanguage === 'all' || repo.language === filterLanguage;
      const matchesType = 
        filterType === 'all' || 
        (filterType === 'forks' && repo.fork) || 
        (filterType === 'sources' && !repo.fork);
      return matchesSearch && matchesLanguage && matchesType;
    })
    .sort((a, b) => {
      if (sortBy === 'stars') return b.stargazers_count - a.stargazers_count;
      if (sortBy === 'forks') return b.forks_count - a.forks_count;
      if (sortBy === 'updated') return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      if (sortBy === 'created') return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      return a.name.localeCompare(b.name);
    });

  const displayedRepos = filteredRepos.slice(0, visibleCount);

  return (
    <div className="space-y-6">
      <div id="repo-filters" className="flex flex-wrap gap-4 items-center justify-between">
        <div className="relative flex-1 min-w-[280px]">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="w-4 h-4 text-[var(--muted)]" />
          </div>
          <input
            id="repo-search"
            type="text"
            placeholder="Search repositories..."
            className="block w-full bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-hidden focus:border-[var(--accent)] transition-colors"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setVisibleCount(10); // Reset pagination on search
            }}
          />
        </div>

        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          <select
            id="type-filter"
            value={filterType}
            onChange={(e) => {
              setFilterType(e.target.value);
              setVisibleCount(10);
            }}
            className="flex-1 md:flex-none bg-[var(--card-bg)] border border-[var(--card-border)] rounded-md py-2 px-3 text-sm focus:outline-hidden cursor-pointer"
          >
            <option value="all">Type: All</option>
            <option value="sources">Sources</option>
            <option value="forks">Forks</option>
          </select>

          <select
            id="lang-filter"
            value={filterLanguage}
            onChange={(e) => {
              setFilterLanguage(e.target.value);
              setVisibleCount(10);
            }}
            className="flex-1 md:flex-none bg-[var(--card-bg)] border border-[var(--card-border)] rounded-md py-2 px-3 text-sm focus:outline-hidden cursor-pointer"
          >
            <option value="all">Language: All</option>
            {languages.map(lang => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>
          
          <div className="flex-1 md:flex-none relative">
            <select
              id="repo-sort"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setVisibleCount(10);
              }}
              className="w-full appearance-none bg-[var(--card-bg)] border border-[var(--card-border)] rounded-md py-2 px-3 pr-8 text-sm focus:outline-hidden cursor-pointer"
            >
              <option value="updated">Sort: Last Updated</option>
              <option value="created">Sort: Created Date</option>
              <option value="stars">Sort: Stars</option>
              <option value="forks">Sort: Forks</option>
              <option value="name">Sort: Name</option>
            </select>
            <ArrowUpDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-[var(--muted)] pointer-events-none" />
          </div>
        </div>
      </div>

      <div id="repo-grid" className="grid grid-cols-1 gap-4">
        {displayedRepos.length > 0 ? (
          <>
            {displayedRepos.map((repo, i) => (
              <div key={repo.id}>
                <RepoCard repo={repo} index={i} />
              </div>
            ))}
            
            {visibleCount < filteredRepos.length && (
              <div className="pt-4 flex justify-center">
                <button
                  onClick={() => setVisibleCount(prev => prev + 10)}
                  className="px-6 py-2 bg-[var(--muted-bg)]/20 hover:bg-[var(--muted-bg)]/40 border border-[var(--card-border)] text-[var(--muted)] hover:text-[var(--fg)] rounded-full text-xs font-bold transition-all uppercase tracking-widest active:scale-95"
                >
                  Load More Repositories
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="col-span-full py-20 text-center border-2 border-dashed border-[var(--card-border)] rounded-2xl bg-[var(--muted-bg)]/30">
            <div className="flex flex-col items-center gap-2">
              <SearchIcon className="w-10 h-10 text-[var(--muted)] opacity-20 mb-2" />
              <p className="text-sm font-semibold text-[var(--fg)]">No repositories found</p>
              <p className="text-xs text-[var(--muted)] max-w-[240px] mx-auto">
                Try adjusting your search terms or filters to find what you're looking for.
              </p>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setFilterLanguage('all');
                  setFilterType('all');
                }}
                className="mt-4 text-xs font-bold text-[var(--accent)] hover:underline"
              >
                Clear all filters
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
