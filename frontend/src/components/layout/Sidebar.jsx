// src/components/layout/Sidebar.jsx
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  TrendingUp,
  Bookmark,
  Users,
  Hash,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext.jsx';
import { cn } from '../../lib/utils.js';
import Tooltip from '../ui/Tooltip.jsx';

const NAV_ITEMS = [
  { to: '/', icon: Home, label: 'Home Feed' },
  { to: '/search', icon: TrendingUp, label: 'Explore' },
  { to: '/search?tags=javascript', icon: Hash, label: 'JavaScript' },
  { to: '/search?tags=react', icon: Hash, label: 'React' },
  { to: '/search?tags=python', icon: Hash, label: 'Python' },
];

const AUTH_ITEMS = [
  { to: '/bookmarks', icon: Bookmark, label: 'Bookmarks' },
  { to: '/following', icon: Users, label: 'Following' },
];

const Sidebar = () => {
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('devconnect-sidebar-collapsed') === 'true';
  });

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem('devconnect-sidebar-collapsed', String(next));
      return next;
    });
  };

  const isActive = (path) =>
    location.pathname === path || location.pathname + location.search === path;

  const renderLink = ({ to, icon: Icon, label }) => {
    const active = isActive(to);
    const linkEl = (
      <Link
        key={to}
        to={to}
        className={cn(
          'relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150',
          collapsed && 'justify-center px-0',
          active
            ? 'text-indigo-400'
            : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-elevated)]'
        )}
      >
        {active && (
          <motion.span
            layoutId="sidebar-active"
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="absolute inset-0 rounded-xl bg-indigo-500/10 border border-indigo-500/20 -z-10"
          />
        )}
        <Icon size={18} className="shrink-0" />
        {!collapsed && <span className="truncate">{label}</span>}
      </Link>
    );

    return collapsed ? (
      <Tooltip key={to} content={label} side="right">
        {linkEl}
      </Tooltip>
    ) : (
      linkEl
    );
  };

  return (
    <motion.aside
      animate={{ width: collapsed ? 68 : 232 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="hidden lg:block flex-shrink-0"
    >
      <div className="sticky top-20 space-y-1">
        <div className={cn('flex items-center mb-2', collapsed ? 'justify-center' : 'justify-between px-2')}>
          {!collapsed && (
            <span className="text-[11px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider">
              Discover
            </span>
          )}
          <Tooltip content={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} side="right">
            <button
              type="button"
              onClick={toggleCollapsed}
              className="btn-ghost p-1.5 rounded-lg text-[var(--color-text-muted)] cursor-pointer"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
            </button>
          </Tooltip>
        </div>

        {NAV_ITEMS.map(renderLink)}

        {isAuthenticated && (
          <>
            <div className="border-t border-[var(--color-border)] my-3" />
            {!collapsed && (
              <p className="px-3.5 text-[11px] font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-1">
                My Space
              </p>
            )}
            {AUTH_ITEMS.map(renderLink)}
          </>
        )}
      </div>
    </motion.aside>
  );
};

export default Sidebar;
