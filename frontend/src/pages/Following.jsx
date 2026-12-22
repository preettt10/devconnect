// src/pages/Following.jsx
import { Link } from 'react-router-dom';
import { Users } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout.jsx';
import Avatar from '../components/ui/Avatar.jsx';
import Badge from '../components/ui/Badge.jsx';
import FollowButton from '../components/user/FollowButton.jsx';
import { ProfileCardSkeleton } from '../components/ui/Skeleton.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useFollowing } from '../hooks/useUsers.js';

const Following = () => {
  const { user: currentUser } = useAuth();
  const { data, isLoading } = useFollowing(currentUser?._id);
  const following = data?.following || [];

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center justify-center">
            <Users size={20} className="text-indigo-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[var(--color-text-primary)]">
              Following
            </h1>
            <p className="text-sm text-[var(--color-text-muted)]">Developers you are following</p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid sm:grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <ProfileCardSkeleton key={i} />
            ))}
          </div>
        ) : following.length === 0 ? (
          <div className="card p-12 text-center">
            <div className="w-14 h-14 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users size={26} className="text-indigo-400" />
            </div>
            <h3 className="font-semibold text-[var(--color-text-primary)] mb-2">
              Not following anyone yet
            </h3>
            <p className="text-sm text-[var(--color-text-muted)] mb-5">
              Follow developers to customize your feed and see their latest posts.
            </p>
            <Link to="/search" className="btn-primary inline-flex">
              Find developers to follow
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {following.map((u) => (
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
                    isFollowing={true}
                    username={u.username}
                    size="sm"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default Following;
