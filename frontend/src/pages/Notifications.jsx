// src/pages/Notifications.jsx
import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, UserPlus, Reply, Bell, CheckCheck, Trash2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import AppLayout from '../components/layout/AppLayout.jsx';
import Avatar from '../components/ui/Avatar.jsx';
import Button from '../components/ui/Button.jsx';
import { Skeleton } from '../components/ui/Skeleton.jsx';
import { useSocket } from '../context/SocketContext.jsx';
import {
  useNotifications,
  useMarkAllRead,
  useMarkOneRead,
  useDeleteNotification,
  notificationKeys,
} from '../hooks/useNotifications.js';
import toast from 'react-hot-toast';
import { cn } from '../lib/utils.js';

const ICONS = {
  like: { icon: Heart, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
  comment: { icon: MessageCircle, color: 'text-indigo-400', bg: 'bg-indigo-500/10 border-indigo-500/20' },
  follow: { icon: UserPlus, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
  reply: { icon: Reply, color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20' },
};

const NotificationSkeleton = () => (
  <div className="card p-4 flex items-center gap-4">
    <Skeleton className="w-9 h-9 rounded-xl" />
    <Skeleton className="w-8 h-8 rounded-full" />
    <div className="flex-1 space-y-2">
      <Skeleton className="h-3.5 w-3/4 rounded" />
      <Skeleton className="h-2.5 w-24 rounded" />
    </div>
  </div>
);

const Notifications = () => {
  const qc = useQueryClient();
  const { socket } = useSocket();

  const { data, isLoading } = useNotifications({ limit: 30 });
  const { mutate: markAllRead, isPending: markingAll } = useMarkAllRead();
  const { mutate: markOneRead } = useMarkOneRead();
  const { mutate: deleteNotif } = useDeleteNotification();

  useEffect(() => {
    if (!socket) return;
    const handler = (notification) => {
      toast.custom(
        (t) => (
          <div
            className={cn(
              'card p-4 flex items-center gap-3 shadow-[var(--shadow-elevated)] max-w-sm',
              t.visible ? 'animate-slide-up' : 'opacity-0'
            )}
          >
            <Bell size={18} className="text-indigo-400 flex-shrink-0" />
            <span className="text-sm text-[var(--color-text-secondary)]">
              {notification.message}
            </span>
          </div>
        ),
        { duration: 4000 }
      );
      qc.invalidateQueries({ queryKey: notificationKeys.all });
    };
    socket.on('notification:new', handler);
    return () => socket.off('notification:new', handler);
  }, [socket, qc]);

  const notifications = data?.notifications || [];
  const unreadCount = data?.unreadCount || 0;

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center justify-center">
              <Bell size={20} className="text-indigo-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[var(--color-text-primary)]">
                Notifications
              </h1>
              <p className="text-sm text-[var(--color-text-muted)]">
                {unreadCount > 0 ? `${unreadCount} unread` : 'Real-time activity updates'}
              </p>
            </div>
          </div>

          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              isLoading={markingAll}
              onClick={() => markAllRead()}
              leftIcon={<CheckCheck size={14} />}
              id="mark-all-read"
            >
              Mark all read
            </Button>
          )}
        </div>

        {isLoading ? (
          <div className="space-y-2.5">
            {[...Array(5)].map((_, i) => (
              <NotificationSkeleton key={i} />
            ))}
          </div>
        ) : notifications.length === 0 ? (
          <div className="card p-12 text-center">
            <div className="w-14 h-14 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Bell size={26} className="text-indigo-400" />
            </div>
            <h3 className="font-semibold text-[var(--color-text-primary)] mb-2">All caught up!</h3>
            <p className="text-sm text-[var(--color-text-muted)]">
              You have no notifications yet. Start engaging with posts and developers!
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            <AnimatePresence initial={false}>
              {notifications.map((notif) => {
                const config = ICONS[notif.type] || ICONS.like;
                const IconComp = config.icon;

                return (
                  <motion.div
                    key={notif._id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.18 }}
                    className={cn(
                      'group card p-4 flex items-start gap-3.5 transition-all duration-200 cursor-pointer hover:border-[var(--color-border-light)] shadow-[var(--shadow-card)]',
                      !notif.isRead && 'border-l-2 border-l-indigo-500'
                    )}
                    onClick={() => !notif.isRead && markOneRead(notif._id)}
                  >
                    <div
                      className={cn(
                        'w-9 h-9 rounded-xl border flex items-center justify-center flex-shrink-0',
                        config.bg
                      )}
                    >
                      <IconComp size={16} className={config.color} />
                    </div>

                    <Link
                      to={`/profile/${notif.sender?.username}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Avatar src={notif.sender?.avatar} name={notif.sender?.name} size="sm" />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[var(--color-text-secondary)]">
                        <Link
                          to={`/profile/${notif.sender?.username}`}
                          className="font-semibold text-[var(--color-text-primary)] hover:text-indigo-400 transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {notif.sender?.name}
                        </Link>{' '}
                        {notif.type === 'like' && 'liked your post'}
                        {notif.type === 'comment' && 'commented on your post'}
                        {notif.type === 'follow' && 'started following you'}
                        {notif.type === 'reply' && 'replied to your comment'}
                        {notif.post && (
                          <>
                            {' — '}
                            <Link
                              to={`/posts/${notif.post._id}`}
                              className="text-indigo-400 hover:underline"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {notif.post.title}
                            </Link>
                          </>
                        )}
                      </p>
                      <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                        {formatDistanceToNow(new Date(notif.createdAt), { addSuffix: true })}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      {!notif.isRead && <span className="w-2 h-2 bg-indigo-500 rounded-full" />}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteNotif(notif._id);
                        }}
                        className="text-[var(--color-text-muted)] hover:text-red-400 transition-all p-1 rounded opacity-70 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
                        title="Delete notification"
                        aria-label="Delete notification"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default Notifications;
