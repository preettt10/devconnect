// src/pages/Home.jsx
import { useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { PenSquare, TrendingUp, Sparkles, ArrowRight, Terminal, Hash, Flame } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useFeedInfinite, usePosts, postKeys } from '../hooks/usePosts.js';
import AppLayout from '../components/layout/AppLayout.jsx';
import PostCard from '../components/post/PostCard.jsx';
import { PostCardSkeleton } from '../components/ui/Skeleton.jsx';
import { Spinner } from '../components/ui/Spinner.jsx';
import { useSocket } from '../context/SocketContext.jsx';
import { useQueryClient } from '@tanstack/react-query';

const TOPICS = ['javascript', 'react', 'python', 'typescript', 'nodejs', 'devops'];

const Home = () => {
  const { isAuthenticated } = useAuth();
  const { socket } = useSocket();
  const qc = useQueryClient();
  const observerRef = useRef(null);
  const loadMoreRef = useRef(null);

  const feedQuery = useFeedInfinite();
  const allPostsQuery = usePosts({ sort: 'createdAt', order: 'desc' });

  const handleObserver = useCallback(
    (entries) => {
      const [entry] = entries;
      if (entry.isIntersecting && feedQuery.hasNextPage && !feedQuery.isFetchingNextPage) {
        feedQuery.fetchNextPage();
      }
    },
    [feedQuery]
  );

  useEffect(() => {
    const el = loadMoreRef.current;
    if (!el) return;
    observerRef.current = new IntersectionObserver(handleObserver, { rootMargin: '200px' });
    observerRef.current.observe(el);
    return () => observerRef.current?.disconnect();
  }, [handleObserver]);

  useEffect(() => {
    if (!socket) return;
    const handler = () => qc.invalidateQueries({ queryKey: postKeys.feed() });
    socket.on('notification:new', handler);
    return () => socket.off('notification:new', handler);
  }, [socket, qc]);

  const posts = isAuthenticated
    ? feedQuery.data?.pages.flatMap((p) => p.posts) ?? []
    : allPostsQuery.data?.posts ?? [];

  const isLoading = isAuthenticated ? feedQuery.isLoading : allPostsQuery.isLoading;

  return (
    <AppLayout>
      <div className="flex gap-8 items-start">
        {/* Center Feed */}
        <div className="flex-1 min-w-0 max-w-2xl">
          {/* Hero banner for guests */}
          {!isAuthenticated && (
            <section className="card p-6 sm:p-8 mb-8 relative overflow-hidden shadow-[var(--shadow-card)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.2),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.12),transparent_55%)] pointer-events-none" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/25 bg-indigo-500/10 text-indigo-400 text-xs font-mono mb-4">
                  <Sparkles size={13} />
                  <span>Developer Community Platform</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-text-primary)] mb-3 leading-tight">
                  Where developers <span className="gradient-text">share, learn, and ship.</span>
                </h1>
                <p className="text-sm sm:text-base text-[var(--color-text-secondary)] mb-6 max-w-xl">
                  Write technical posts with code snippets, follow engineers across stacks, and join real-time discussions.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link to="/register" className="btn-primary">
                    <PenSquare size={16} />
                    Start writing
                    <ArrowRight size={15} />
                  </Link>
                  <Link to="/search" className="btn-secondary">
                    <Terminal size={16} />
                    Explore directory
                  </Link>
                </div>
              </div>
            </section>
          )}

          {/* Quick write prompt for authenticated users */}
          {isAuthenticated && (
            <Link
              to="/create"
              className="card p-4 mb-6 flex items-center gap-3.5 hover:border-indigo-500/40 hover:shadow-[var(--shadow-elevated)] transition-all duration-200 group"
              id="home-write-prompt"
            >
              <div className="w-9 h-9 bg-indigo-500/15 border border-indigo-500/20 rounded-xl flex items-center justify-center group-hover:bg-indigo-500/25 transition-colors">
                <PenSquare size={17} className="text-indigo-400" />
              </div>
              <span className="text-sm text-[var(--color-text-muted)] group-hover:text-[var(--color-text-secondary)] transition-colors">
                Share a snippet, TIL, or engineering deep-dive...
              </span>
            </Link>
          )}

          {/* Posts Feed */}
          <div className="space-y-5">
            {isLoading ? (
              [...Array(4)].map((_, i) => <PostCardSkeleton key={i} />)
            ) : posts.length === 0 ? (
              <div className="card p-12 text-center">
                <div className="w-14 h-14 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <TrendingUp size={26} className="text-indigo-400" />
                </div>
                <h3 className="font-semibold text-[var(--color-text-primary)] mb-1.5">
                  {isAuthenticated ? 'Your feed is empty' : 'No posts yet'}
                </h3>
                <p className="text-sm text-[var(--color-text-muted)] mb-5 max-w-sm mx-auto">
                  {isAuthenticated
                    ? 'Follow developers in the directory to see their latest posts and code snippets here.'
                    : 'Be the first to publish an engineering post.'}
                </p>
                <Link
                  to={isAuthenticated ? '/search' : '/create'}
                  className="btn-primary inline-flex"
                >
                  {isAuthenticated ? 'Discover developers' : 'Write first post'}
                </Link>
              </div>
            ) : (
              posts.map((post) => <PostCard key={post._id} post={post} />)
            )}

            {isAuthenticated && (
              <div ref={loadMoreRef} className="flex justify-center py-4">
                {feedQuery.isFetchingNextPage && <Spinner />}
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar (desktop xl) */}
        <aside className="hidden xl:block w-72 flex-shrink-0 sticky top-20 space-y-5">
          <div className="card p-5 shadow-[var(--shadow-card)]">
            <div className="flex items-center gap-2 mb-3">
              <Hash size={15} className="text-indigo-400" />
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                Topics
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {TOPICS.map((tag) => (
                <Link
                  key={tag}
                  to={`/search?tags=${tag}`}
                  className="badge badge-muted font-mono hover:border-indigo-500/40 hover:text-indigo-400 transition-colors px-2.5 py-1"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>

          {posts.length > 0 && (
            <div className="card p-5 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-2 mb-3">
                <Flame size={15} className="text-indigo-400" />
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                  Recent in Feed
                </h2>
              </div>
              <div className="space-y-3">
                {posts.slice(0, 4).map((p) => (
                  <Link
                    key={p._id}
                    to={`/posts/${p._id}`}
                    className="block group"
                  >
                    <p className="text-sm font-medium text-[var(--color-text-primary)] group-hover:text-indigo-400 transition-colors line-clamp-2 leading-snug">
                      {p.title}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                      @{p.author?.username} · {p.readTime} min read
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </AppLayout>
  );
};

export default Home;
