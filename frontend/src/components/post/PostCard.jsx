// src/components/post/PostCard.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, MessageCircle, Bookmark, Clock, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import Avatar from '../ui/Avatar.jsx';
import Badge from '../ui/Badge.jsx';
import CodeBlock from '../ui/CodeBlock.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useLikePost, useBookmarkPost } from '../../hooks/usePosts.js';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '../../lib/utils.js';

const extractCodeSnippet = (content = '') => {
  const match = content.match(/```(\w+)?\n([\s\S]*?)```/);
  if (!match) return null;
  return { language: match[1] || 'code', code: match[2].trim() };
};

const PostCard = ({ post }) => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { mutate: likePost } = useLikePost();
  const { mutate: bookmarkPost } = useBookmarkPost();

  const serverLiked = post.likes?.some((id) => (id._id || id) === user?._id) ?? false;
  const serverBookmarked = post.bookmarks?.some((id) => (id._id || id) === user?._id) ?? false;
  const serverLikesCount = post.likes?.length ?? 0;

  // Optimistic UI overrides
  const [optimisticLike, setOptimisticLike] = useState(null);
  const [optimisticBookmark, setOptimisticBookmark] = useState(null);

  const isLiked = optimisticLike !== null ? optimisticLike.liked : serverLiked;
  const likesCount = optimisticLike !== null ? optimisticLike.count : serverLikesCount;
  const isBookmarked = optimisticBookmark !== null ? optimisticBookmark : serverBookmarked;

  const snippet = extractCodeSnippet(post.content);

  const handleLike = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    const nextLiked = !isLiked;
    setOptimisticLike({ liked: nextLiked, count: likesCount + (nextLiked ? 1 : -1) });
    likePost(post._id, {
      onSettled: () => setOptimisticLike(null),
    });
  };

  const handleBookmark = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setOptimisticBookmark(!isBookmarked);
    bookmarkPost(post._id, {
      onSettled: () => setOptimisticBookmark(null),
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="card hover:border-[var(--color-border-light)] transition-all duration-200 hover:shadow-[var(--shadow-elevated)] group"
    >
      {/* Cover image */}
      {post.coverImage && (
        <Link to={`/posts/${post._id}`} className="block overflow-hidden rounded-t-xl">
          <img
            src={post.coverImage}
            alt={post.title}
            loading="lazy"
            className="w-full h-48 object-cover group-hover:scale-[1.01] transition-transform duration-300"
          />
        </Link>
      )}

      <div className="p-5">
        {/* Author */}
        <div className="flex items-center gap-3 mb-3">
          <Link to={`/profile/${post.author?.username}`}>
            <Avatar src={post.author?.avatar} name={post.author?.name} size="sm" />
          </Link>
          <div className="min-w-0">
            <Link
              to={`/profile/${post.author?.username}`}
              className="text-sm font-medium text-[var(--color-text-primary)] hover:text-indigo-400 transition-colors truncate block"
            >
              {post.author?.name}
            </Link>
            <div className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
              <span>{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</span>
              <span>·</span>
              <Clock size={11} />
              <span>{post.readTime} min read</span>
            </div>
          </div>
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {post.tags.slice(0, 4).map((tag) => (
              <Link key={tag} to={`/search?tags=${tag}`}>
                <Badge variant="muted" className="hover:border-indigo-500/40 hover:text-indigo-400 transition-colors">
                  #{tag}
                </Badge>
              </Link>
            ))}
          </div>
        )}

        {/* Title */}
        <Link to={`/posts/${post._id}`} className="block mb-3">
          <h2 className="text-lg font-bold text-[var(--color-text-primary)] group-hover:text-indigo-400 transition-colors duration-200 line-clamp-2 leading-snug">
            {post.title}
          </h2>
        </Link>

        {/* Code snippet preview if present */}
        {snippet && (
          <Link to={`/posts/${post._id}`} className="block mb-3">
            <CodeBlock code={snippet.code} language={snippet.language} compact />
          </Link>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-[var(--color-border)]">
          <div className="flex items-center gap-4">
            <motion.button
              type="button"
              whileTap={{ scale: 0.85 }}
              onClick={handleLike}
              aria-label={isLiked ? 'Unlike post' : 'Like post'}
              className={cn(
                'flex items-center gap-1.5 text-sm transition-colors duration-150 cursor-pointer',
                isLiked
                  ? 'text-red-400 font-medium'
                  : 'text-[var(--color-text-muted)] hover:text-red-400'
              )}
            >
              <Heart size={16} fill={isLiked ? 'currentColor' : 'none'} />
              <span>{likesCount}</span>
            </motion.button>

            <Link
              to={`/posts/${post._id}#comments`}
              className="flex items-center gap-1.5 text-sm text-[var(--color-text-muted)] hover:text-indigo-400 transition-colors"
            >
              <MessageCircle size={16} />
              <span>{post.commentsCount ?? 0}</span>
            </Link>

            <span className="flex items-center gap-1.5 text-sm text-[var(--color-text-muted)]">
              <Eye size={16} />
              <span>{post.views ?? 0}</span>
            </span>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            onClick={handleBookmark}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark post'}
            className={cn(
              'transition-colors duration-150 cursor-pointer',
              isBookmarked
                ? 'text-indigo-400'
                : 'text-[var(--color-text-muted)] hover:text-indigo-400'
            )}
          >
            <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
};

export default PostCard;
