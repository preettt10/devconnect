// src/pages/PostDetail.jsx
import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Heart, Bookmark, Clock, Eye, Share2, ArrowLeft, Trash2, Edit } from 'lucide-react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { formatDistanceToNow } from 'date-fns';
import AppLayout from '../components/layout/AppLayout.jsx';
import Avatar from '../components/ui/Avatar.jsx';
import Badge from '../components/ui/Badge.jsx';
import CodeBlock from '../components/ui/CodeBlock.jsx';
import { Skeleton, PostCardSkeleton } from '../components/ui/Skeleton.jsx';
import CommentList from '../components/comment/CommentList.jsx';
import CommentForm from '../components/comment/CommentForm.jsx';
import { usePost, useLikePost, useBookmarkPost, useDeletePost } from '../hooks/usePosts.js';
import { useAuth } from '../context/AuthContext.jsx';
import Button from '../components/ui/Button.jsx';
import toast from 'react-hot-toast';
import { cn } from '../lib/utils.js';

const PostDetail = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { data: post, isLoading, isError } = usePost(id);
  const { mutate: likePost } = useLikePost();
  const { mutate: bookmarkPost } = useBookmarkPost();
  const { mutate: deletePost, isPending: deleting } = useDeletePost();

  const [optimisticLike, setOptimisticLike] = useState(null);
  const [optimisticBookmark, setOptimisticBookmark] = useState(null);

  if (isLoading) {
    return (
      <AppLayout>
        <div className="max-w-3xl mx-auto space-y-6">
          <Skeleton className="h-8 w-24 rounded-lg" />
          <Skeleton className="h-64 w-full rounded-2xl" />
          <PostCardSkeleton />
        </div>
      </AppLayout>
    );
  }

  if (isError || !post) {
    return (
      <AppLayout>
        <div className="max-w-xl mx-auto card p-12 text-center">
          <h2 className="text-xl font-bold mb-2">Post not found</h2>
          <p className="text-sm text-[var(--color-text-muted)] mb-5">
            This post may have been deleted or moved.
          </p>
          <Button onClick={() => navigate('/')}>Back to Feed</Button>
        </div>
      </AppLayout>
    );
  }

  const serverLiked = post.likes?.some((uid) => (uid._id || uid) === user?._id) ?? false;
  const serverBookmarked = post.bookmarks?.some((uid) => (uid._id || uid) === user?._id) ?? false;
  const isLiked = optimisticLike !== null ? optimisticLike.liked : serverLiked;
  const likesCount = optimisticLike !== null ? optimisticLike.count : post.likes?.length ?? 0;
  const isBookmarked = optimisticBookmark !== null ? optimisticBookmark : serverBookmarked;
  const isAuthor = user?._id === (post.author?._id || post.author);

  const handleLike = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    const nextLiked = !isLiked;
    setOptimisticLike({ liked: nextLiked, count: likesCount + (nextLiked ? 1 : -1) });
    likePost(post._id, { onSettled: () => setOptimisticLike(null) });
  };

  const handleBookmark = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setOptimisticBookmark(!isBookmarked);
    bookmarkPost(post._id, { onSettled: () => setOptimisticBookmark(null) });
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    } catch {
      toast.error('Could not copy link');
    }
  };

  const handleDelete = () => {
    if (!confirm('Delete this post? This cannot be undone.')) return;
    deletePost(post._id, {
      onSuccess: () => navigate('/'),
    });
  };

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto">
        <button type="button" onClick={() => navigate(-1)} className="btn-ghost mb-6 text-sm cursor-pointer">
          <ArrowLeft size={16} /> Back
        </button>

        {post.coverImage && (
          <img
            src={post.coverImage}
            alt={post.title}
            loading="lazy"
            className="w-full h-64 sm:h-80 object-cover rounded-2xl mb-8 border border-[var(--color-border)]"
          />
        )}

        <header className="mb-8">
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag) => (
                <Link key={tag} to={`/search?tags=${tag}`}>
                  <Badge variant="muted" className="hover:border-indigo-500/40 hover:text-indigo-400">
                    #{tag}
                  </Badge>
                </Link>
              ))}
            </div>
          )}

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-text-primary)] leading-tight mb-6">
            {post.title}
          </h1>

          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <Link to={`/profile/${post.author?.username}`}>
                <Avatar src={post.author?.avatar} name={post.author?.name} size="md" />
              </Link>
              <div>
                <Link
                  to={`/profile/${post.author?.username}`}
                  className="font-semibold text-[var(--color-text-primary)] hover:text-indigo-400 transition-colors"
                >
                  {post.author?.name}
                </Link>
                <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
                  <span>{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</span>
                  <span>·</span>
                  <Clock size={13} />
                  <span>{post.readTime} min read</span>
                  <span>·</span>
                  <Eye size={13} />
                  <span>{post.views} views</span>
                </div>
              </div>
            </div>

            {isAuthor && (
              <div className="flex items-center gap-2">
                <Link to={`/edit/${post._id}`} className="btn-secondary text-sm py-2">
                  <Edit size={14} /> Edit
                </Link>
                <Button
                  variant="danger"
                  size="sm"
                  isLoading={deleting}
                  onClick={handleDelete}
                  id="delete-post"
                >
                  <Trash2 size={14} />
                </Button>
              </div>
            )}
          </div>
        </header>

        {/* Markdown Content with syntax-highlighted CodeBlock */}
        <div className="card p-6 sm:p-10 mb-8 prose-devconnect shadow-[var(--shadow-card)]">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              code({ className, children, ...props }) {
                const match = /language-(\w+)/.exec(className || '');
                const raw = String(children).replace(/\n$/, '');
                const isBlock = Boolean(match) || raw.includes('\n');
                if (isBlock) {
                  return <CodeBlock code={raw} language={match?.[1] || 'code'} className="my-4" />;
                }
                return (
                  <code className={className} {...props}>
                    {children}
                  </code>
                );
              },
              pre({ children }) {
                return <>{children}</>;
              },
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>

        {/* Action bar */}
        <div className="flex items-center justify-between card p-4 mb-10 shadow-[var(--shadow-card)]">
          <div className="flex items-center gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={handleLike}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer',
                isLiked
                  ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                  : 'btn-ghost'
              )}
              id="like-post"
            >
              <Heart size={16} fill={isLiked ? 'currentColor' : 'none'} />
              <span>{likesCount}</span>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={handleBookmark}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer',
                isBookmarked
                  ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                  : 'btn-ghost'
              )}
              id="bookmark-post"
            >
              <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
              <span>Bookmark</span>
            </motion.button>
          </div>

          <button type="button" onClick={handleShare} className="btn-ghost text-sm cursor-pointer" id="share-post">
            <Share2 size={16} /> Share
          </button>
        </div>

        {/* Comments */}
        <div id="comments" className="space-y-6">
          <CommentForm postId={post._id} />
          <div className="divider" />
          <CommentList postId={post._id} />
        </div>
      </div>
    </AppLayout>
  );
};

export default PostDetail;
