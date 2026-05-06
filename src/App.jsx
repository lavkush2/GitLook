import { AlertCircle, Github, RefreshCw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useState, lazy, Suspense } from 'react';
import LandingPage from './components/layout/LandingPage';
import ThemeToggle from './components/layout/ThemeToggle';
import FullscreenToggle from './components/layout/FullscreenToggle';
import SearchBar from './components/search/SearchBar';
import { ProfileSkeleton, RepoListSkeleton } from './components/ui/Skeleton';
import { fetchRepos, fetchUser } from './services/githubService';

// Lazy load heavy components
const ProfileCard = lazy(() => import('./components/profile/ProfileCard'));
const AnalyticsDashboard = lazy(() => import('./components/analysis/AnalyticsDashboard'));
const RepoList = lazy(() => import('./components/repo/RepoList'));
const FeaturedRepoCard = lazy(() => import('./components/repo/FeaturedRepoCard'));

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const topRepos = repos
    .filter(r => !r.fork)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 4);

  const handleSearch = useCallback(async (username) => {
    if (!username) return;
    setIsLoading(true);
    setError(null);
    setShowLanding(false);
    try {
      const userData = await fetchUser(username);
      const repoData = await fetchRepos(username);
      setUser(userData);
      setRepos(repoData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setUser(null);
      setRepos([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!showLanding && !user) {
      handleSearch('octocat');
    }
  }, [showLanding, user, handleSearch]);

  const resetToHome = () => {
    setShowLanding(true);
  };

  const handleRefresh = useCallback(() => {
    if (user && !isLoading) {
      handleSearch(user.login);
    }
  }, [user, isLoading, handleSearch]);

  if (showLanding) {
    return <LandingPage onEnter={() => setShowLanding(false)} />;
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] font-sans">
      <div className="flex flex-col">
        {/* Mobile Header */}
        <header className="p-4 border-b border-[var(--card-border)] flex justify-between items-center bg-[var(--header-bg)] sticky top-0 z-50 backdrop-blur-md bg-opacity-80">
          <div 
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={resetToHome}
          >
            <Github className="w-5 h-5" />
            <span className="font-bold">GitLook</span>
          </div>
          <div className="flex items-center gap-2">
            {user && (
              <button
                onClick={handleRefresh}
                disabled={isLoading}
                className="p-2 rounded-xl bg-[var(--card-bg)] border border-[var(--card-border)] hover:border-[var(--accent)] text-[var(--muted)] hover:text-[var(--accent)] transition-all shadow-sm disabled:opacity-50"
                title="Refresh Data"
              >
                <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
              </button>
            )}
            <FullscreenToggle />
            <ThemeToggle />
          </div>
        </header>

        <main className="p-4 md:p-8 max-w-5xl w-full mx-auto space-y-12">
          <header className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex-1 w-full flex items-center gap-2">
              <SearchBar onSearch={handleSearch} isLoading={isLoading} />
              {user && (
                <button
                  onClick={handleRefresh}
                  disabled={isLoading}
                  className="p-3 rounded-xl bg-[var(--card-bg)] border border-[var(--card-border)] hover:border-[var(--accent)] text-[var(--muted)] hover:text-[var(--accent)] transition-all shadow-sm disabled:opacity-50 flex-shrink-0"
                  title="Refresh Data"
                >
                  <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
                </button>
              )}
            </div>
            <div className="hidden lg:flex items-center gap-2">
              <FullscreenToggle />
              <ThemeToggle />
            </div>
          </header>

          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-center gap-3"
              >
                <AlertCircle className="w-5 h-5" />
                {error}
              </motion.div>
            )}

            {isLoading ? (
              <section className="space-y-6">
                <ProfileSkeleton />
                <RepoListSkeleton />
              </section>
            ) : (
              <section className="space-y-20">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                  <div className="lg:col-span-1">
                    {user && (
                      <Suspense fallback={<ProfileSkeleton />}>
                        <ProfileCard user={user} />
                      </Suspense>
                    )}
                  </div>

                  <div className="lg:col-span-2 space-y-12">
                    {user && repos.length > 0 && (
                      <Suspense fallback={<div className="h-[500px] bg-[var(--card-bg)] border border-[var(--card-border)] rounded-3xl animate-pulse" />}>
                        <AnalyticsDashboard repos={repos} user={user} />
                      </Suspense>
                    )}

                    {/* Top Projects Section */}
                    {user && topRepos.length > 0 && (
                      <div className="space-y-6">
                        <div className="flex items-center gap-2">
                          <h2 className="text-2xl font-bold tracking-tight">Top Projects</h2>
                          <span className="text-xl">🚀</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <Suspense fallback={<div className="h-40 bg-[var(--card-bg)] rounded-2xl animate-pulse" />}>
                            {topRepos.map((repo, i) => (
                              <FeaturedRepoCard key={repo.id} repo={repo} index={i} />
                            ))}
                          </Suspense>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-6 pt-12 border-t border-[var(--card-border)]">
                  {user && (
                    <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-bold tracking-tight">Repository Archive</h2>
                      <span className="text-sm font-normal text-[var(--muted)] bg-[var(--card-border)]/20 px-2 py-0.5 rounded-full">
                        {repos.length} total
                      </span>
                    </div>
                  )}
                  <Suspense fallback={<RepoListSkeleton />}>
                    <RepoList repos={repos} />
                  </Suspense>
                </div>
              </section>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

