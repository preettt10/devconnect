// src/components/user/ProfileCard.jsx
import { GitBranch, ExternalLink, Users, FileText } from 'lucide-react';
import Avatar from '../ui/Avatar.jsx';
import Badge from '../ui/Badge.jsx';
import FollowButton from './FollowButton.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useSocket } from '../../context/SocketContext.jsx';

const ProfileCard = ({ user, postCount = 0 }) => {
  const { user: currentUser } = useAuth();
  const { isUserOnline } = useSocket();

  if (!user) return null;

  const isFollowing = currentUser
    ? user.followers?.some((f) => (f._id || f) === currentUser._id)
    : false;

  const online = isUserOnline(user._id);

  return (
    <div className="card p-6 shadow-[var(--shadow-card)]">
      <div className="flex flex-col items-center text-center">
        <Avatar
          src={user.avatar}
          name={user.name}
          size="2xl"
          online={online}
          className="mb-4"
        />

        <h2 className="text-xl font-bold tracking-tight text-[var(--color-text-primary)]">
          {user.name}
        </h2>
        <p className="text-[var(--color-text-muted)] text-sm font-mono mt-0.5">
          @{user.username}
        </p>

        {user.bio && (
          <p className="text-[var(--color-text-secondary)] text-sm mt-3 leading-relaxed">
            {user.bio}
          </p>
        )}

        {/* GitHub-style Stats */}
        <div className="grid grid-cols-3 gap-2 mt-5 py-3.5 border-t border-b border-[var(--color-border)] w-full">
          <div className="flex flex-col items-center">
            <span className="font-bold font-mono text-base text-[var(--color-text-primary)]">
              {user.followerCount ?? user.followers?.length ?? 0}
            </span>
            <span className="text-[11px] text-[var(--color-text-muted)] flex items-center gap-1">
              <Users size={11} /> Followers
            </span>
          </div>
          <div className="flex flex-col items-center border-x border-[var(--color-border)]">
            <span className="font-bold font-mono text-base text-[var(--color-text-primary)]">
              {user.followingCount ?? user.following?.length ?? 0}
            </span>
            <span className="text-[11px] text-[var(--color-text-muted)]">Following</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-bold font-mono text-base text-[var(--color-text-primary)]">
              {postCount}
            </span>
            <span className="text-[11px] text-[var(--color-text-muted)] flex items-center gap-1">
              <FileText size={11} /> Posts
            </span>
          </div>
        </div>

        {/* Skills */}
        {user.skills && user.skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-4 justify-center">
            {user.skills.slice(0, 10).map((skill) => (
              <Badge key={skill} variant="brand">
                {skill}
              </Badge>
            ))}
          </div>
        )}

        {/* Links */}
        {(user.githubUrl || user.portfolioUrl) && (
          <div className="flex items-center gap-2 mt-4">
            {user.githubUrl && (
              <a
                href={user.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-3 py-1.5 rounded-lg text-xs"
                title="GitHub"
              >
                <GitBranch size={14} />
                GitHub
              </a>
            )}
            {user.portfolioUrl && (
              <a
                href={user.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost px-3 py-1.5 rounded-lg text-xs"
                title="Portfolio"
              >
                <ExternalLink size={14} />
                Portfolio
              </a>
            )}
          </div>
        )}

        {/* Follow button */}
        <div className="mt-5 w-full">
          <FollowButton
            targetUserId={user._id}
            isFollowing={isFollowing}
            username={user.username}
          />
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
