// src/pages/Search.jsx
import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search as SearchIcon, Users, FileText, X, Hash } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout.jsx';
import PostCard from '../components/post/PostCard.jsx';
import Avatar from '../components/ui/Avatar.jsx';
import Badge from '../components/ui/Badge.jsx';
import { Spinner } from '../components/ui/Spinner.jsx';
import { PostCardSkeleton, ProfileCardSkeleton } from '../components/ui/Skeleton.jsx';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs.jsx';
import FollowButton from '../components/user/FollowButton.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useSearchPosts } from '../hooks/usePosts.js';
import { useSearchUsers } from '../hooks/useUsers.js';

const POPULAR_TAGS = [
  'javascript',
  'react',
  'python',
  'typescript',
  'nodejs',
  'css',
  'nextjs',
  'devops',
];

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('posts');
  const { user: currentUser } = useAuth();
  const [showSuggestions, setShowSuggestions] = useState(false);

  const q = searchParams.get('q') || '';
  const tags = searchParams.get('tags') || '';

  const [prevQ, setPrevQ] = useState(q);
  const [inputValue, setInputValue] = useState(q);

  if (q !== prevQ) {
    setPrevQ(q);
    setInputValue(q);
  }

  const handleSearch = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setSearchParams({ q: inputValue.trim() });
      setShowSuggestions(false);
    }
  };

  const handleTagClick = (tag) => {
    setSearchParams({ tags: tag });
    setInputValue('');
    setShowSuggestions(false);
    setActiveTab('posts');
  };

  const clearSearch = () => {
    setSearchParams({});
    setInputValue('');
    setShowSuggestions(false);
  };

  const { data: postsData, isLoading: postsLoading } = useSearchPosts(
    q || undefined,
    tags || undefined
  );
  const { data: usersData, isLoading: usersLoading } = useSearchUsers(q);

  const isSuggesting = showSuggestions && inputValue.trim().length > 0;
  const { data: userSuggestionsData, isLoading: userSuggestionsLoading } = useSearchUsers(
    isSuggesting ? inputValue.trim() : ''
  );
  const { data: postSuggestionsData, isLoading: postSuggestionsLoading } = useSearchPosts(
    isSuggesting ? inputValue.trim() : undefined,
    undefined
  );

  const userSuggestions = userSuggestionsData?.users?.slice(0, 3) || [];
  const postSuggestions = postSuggestionsData?.posts?.slice(0, 3) || [];
  const hasSuggestions = userSuggestions.length > 0 || postSuggestions.length > 0;
  const hasQuery = !!(q || tags);

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-[var(--color-text-primary)]">
            {hasQuery ? `Results for "${q || '#' + tags}"` : 'Explore Directory'}
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">
            Search technical articles, code snippets, and developers across DevConnect.
          </p>
        </div>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="relative mb-6">
          <SearchIcon
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] pointer-events-none"
          />
          <input
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            placeholder="Search posts, developers, skills..."
            className="input pl-11 pr-10 h-12"
            id="search-input"
            autoFocus={!hasQuery}
            autoComplete="off"
          />
          {(inputValue || hasQuery) && (
            <button
              type="button"
              onClick={clearSearch}
              aria-label="Clear search"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] cursor-pointer"
            >
              <X size={16} />
            </button>
          )}

          {/* Autocomplete dropdown suggestions */}
          {showSuggestions && inputValue.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-2 z-50 card p-4 shadow-[var(--shadow-elevated)] animate-scale-in max-h-96 overflow-y-auto">
              {userSuggestionsLoading || postSuggestionsLoading ? (
                <div className="flex justify-center py-4">
                  <Spinner size="sm" />
                </div>
              ) : !hasSuggestions ? (
                <p className="text-sm text-[var(--color-text-muted)] text-center py-2">
                  No quick matches found
                </p>
              ) : (
                <div className="space-y-4">
                  {userSuggestions.length > 0 && (
                    <div>
                      <h4 className="text-[11px] font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-2">
                        Developers
                      </h4>
                      <div className="space-y-1.5">
                        {userSuggestions.map((u) => (
                          <Link
                            key={u._id}
                            to={`/profile/${u.username}`}
                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-[var(--color-bg-elevated)] transition-colors"
                          >
                            <Avatar src={u.avatar} name={u.name} size="sm" />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-[var(--color-text-primary)] truncate">
                                {u.name}
                              </p>
                              <p className="text-xs font-mono text-[var(--color-text-muted)] truncate">
                                @{u.username}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {postSuggestions.length > 0 && (
                    <div>
                      <h4 className="text-[11px] font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-2">
                        Posts
                      </h4>
                      <div className="space-y-1.5">
                        {postSuggestions.map((p) => (
                          <Link
                            key={p._id}
                            to={`/posts/${p._id}`}
                            className="block p-2 rounded-lg hover:bg-[var(--color-bg-elevated)] transition-colors"
                          >
                            <p className="text-sm font-medium text-[var(--color-text-primary)] hover:text-indigo-400 transition-colors truncate">
                              {p.title}
                            </p>
                            <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                              {p.readTime} min read
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </form>

        {/* Filter chips */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Hash size={14} className="text-indigo-400" />
            <h2 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
              Filter by Topic
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {POPULAR_TAGS.map((tag) => {
              const selected = tags === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => (selected ? clearSearch() : handleTagClick(tag))}
                  className={`badge font-mono text-xs px-3 py-1.5 cursor-pointer transition-all ${
                    selected
                      ? 'badge-brand ring-1 ring-indigo-500/40'
                      : 'badge-muted hover:border-indigo-500/40 hover:text-indigo-400'
                  }`}
                >
                  #{tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Tabs */}
        {hasQuery && (
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-2">
              <TabsTrigger value="posts" id="tab-posts">
                <FileText size={15} />
                <span>Posts</span>
                {postsData?.pagination?.total != null && (
                  <span className="font-mono text-xs opacity-75">
                    ({postsData.pagination.total})
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger value="users" id="tab-users">
                <Users size={15} />
                <span>Developers</span>
                {usersData?.pagination?.total != null && (
                  <span className="font-mono text-xs opacity-75">
                    ({usersData.pagination.total})
                  </span>
                )}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="posts">
              <div className="space-y-4">
                {postsLoading ? (
                  [...Array(3)].map((_, i) => <PostCardSkeleton key={i} />)
                ) : postsData?.posts?.length === 0 ? (
                  <div className="card p-12 text-center">
                    <p className="text-[var(--color-text-muted)]">
                      No posts found for this search.
                    </p>
                  </div>
                ) : (
                  postsData?.posts?.map((post) => <PostCard key={post._id} post={post} />)
                )}
              </div>
            </TabsContent>

            <TabsContent value="users">
              {usersLoading ? (
                <div className="grid sm:grid-cols-2 gap-4">
                  {[...Array(4)].map((_, i) => (
                    <ProfileCardSkeleton key={i} />
                  ))}
                </div>
              ) : usersData?.users?.length === 0 ? (
                <div className="card p-12 text-center">
                  <p className="text-[var(--color-text-muted)]">No developers found.</p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4">
                  {usersData?.users?.map((u) => {
                    const isFollowing = currentUser
                      ? u.followers?.some((f) => (f._id || f) === currentUser._id)
                      : false;
                    return (
                      <div
                        key={u._id}
                        className="card p-4 flex flex-col justify-between gap-4 hover:border-[var(--color-border-light)] transition-colors shadow-[var(--shadow-card)]"
                      >
                        <div className="flex items-start gap-3.5">
                          <Link to={`/profile/${u.username}`}>
                            <Avatar src={u.avatar} name={u.name} size="md" />
                          </Link>
                          <div className="flex-1 min-w-0">
                            <Link
                              to={`/profile/${u.username}`}
                              className="font-semibold text-[var(--color-text-primary)] hover:text-indigo-400 transition-colors truncate block"
                            >
                              {u.name}
                            </Link>
                            <p className="text-xs font-mono text-[var(--color-text-muted)] truncate">
                              @{u.username}
                            </p>
                            {u.bio && (
                              <p className="text-xs text-[var(--color-text-secondary)] line-clamp-2 mt-1.5">
                                {u.bio}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--color-border)]">
                          <div className="flex gap-1 flex-wrap">
                            {u.skills?.slice(0, 2).map((s) => (
                              <Badge key={s} variant="brand">
                                {s}
                              </Badge>
                            ))}
                          </div>
                          <FollowButton
                            targetUserId={u._id}
                            isFollowing={isFollowing}
                            username={u.username}
                            size="sm"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </TabsContent>
          </Tabs>
        )}
      </div>
    </AppLayout>
  );
};

export default Search;
