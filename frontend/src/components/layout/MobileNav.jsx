// src/components/layout/MobileNav.jsx
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, PlusSquare, Bell, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useUnreadCount } from '../../hooks/useNotifications.js';
import { cn } from '../../lib/utils.js';

const MobileNav = () => {
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();
  const { data: unreadCount = 0 } = useUnreadCount(isAuthenticated);

  const items = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/search', icon: Search, label: 'Explore' },
    { to: isAuthenticated ? '/create' : '/login', icon: PlusSquare, label: 'Write' },
    {
      to: isAuthenticated ? '/notifications' : '/login',
      icon: Bell,
      label: 'Alerts',
      badge: unreadCount,
    },
    {
      to: isAuthenticated ? `/profile/${user?.username}` : '/login',
      icon: User,
      label: isAuthenticated ? 'Profile' : 'Sign in',
    },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[var(--color-border)] bg-[var(--color-bg-primary)]/90 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-15">
        {items.map(({ to, icon: Icon, label, badge }) => {
          const active = location.pathname === to;
          return (
            <Link
              key={label}
              to={to}
              className={cn(
                'relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors',
                active
                  ? 'text-indigo-400'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
              )}
            >
              <div className="relative">
                <Icon size={20} />
                {badge > 0 && (
                  <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-indigo-500" />
                )}
              </div>
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileNav;
