// src/components/layout/Navbar.jsx
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Code2,
  Bell,
  Search,
  Plus,
  LogOut,
  User,
  Menu,
  X,
  Bookmark,
  Users,
  Sun,
  Moon,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext.jsx';
import { useSocket } from '../../context/SocketContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';
import { useQueryClient } from '@tanstack/react-query';
import { useUnreadCount } from '../../hooks/useNotifications.js';
import Avatar from '../ui/Avatar.jsx';
import Tooltip from '../ui/Tooltip.jsx';
import {
  Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
} from '../ui/Dropdown.jsx';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { isConnected } = useSocket();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const qc = useQueryClient();

  const { data: unreadCount = 0 } = useUnreadCount(isAuthenticated);

  // Global "/" shortcut to jump to search when not typing in an input
  useEffect(() => {
    const onKeyDown = (e) => {
      if (
        e.key === '/' &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName) &&
        !document.activeElement?.isContentEditable
      ) {
        e.preventDefault();
        navigate('/search');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate]);

  const handleLogout = async () => {
    await logout();
    qc.clear();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm shadow-indigo-600/30 group-hover:bg-indigo-500 transition-colors">
              <Code2 size={18} className="text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight gradient-text hidden sm:block">
              DevConnect
            </span>
          </Link>

          {/* Center search trigger */}
          <div className="hidden md:flex flex-1 max-w-md mx-6">
            <button
              type="button"
              onClick={() => navigate('/search')}
              className="w-full flex items-center gap-3 px-3.5 py-2 bg-[var(--color-bg-secondary)]
                         border border-[var(--color-border)] rounded-xl text-[var(--color-text-muted)]
                         hover:border-indigo-500/50 hover:text-[var(--color-text-secondary)]
                         transition-all duration-200 text-sm cursor-pointer"
            >
              <Search size={15} />
              <span>Search posts, developers...</span>
              <kbd className="ml-auto font-mono text-[11px] bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded px-1.5 py-0.5">
                /
              </kbd>
            </button>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Theme toggle */}
            <Tooltip content={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
              <button
                type="button"
                onClick={toggleTheme}
                className="btn-ghost p-2 rounded-lg cursor-pointer"
                aria-label="Toggle color theme"
                id="nav-theme-toggle"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </Tooltip>

            {isAuthenticated ? (
              <>
                {/* Write button */}
                <Link
                  to="/create"
                  className="hidden sm:flex btn-primary text-sm py-2 px-3.5"
                  id="nav-write-post"
                >
                  <Plus size={16} />
                  Write
                </Link>

                {/* Notifications */}
                <Tooltip content="Notifications">
                  <Link
                    to="/notifications"
                    className="relative btn-ghost p-2 rounded-lg"
                    id="nav-notifications"
                    aria-label="Notifications"
                  >
                    <Bell size={19} />
                    {unreadCount > 0 && (
                      <motion.span
                        initial={{ scale: 0.6 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 bg-indigo-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center"
                      >
                        {unreadCount > 9 ? '9+' : unreadCount}
                      </motion.span>
                    )}
                  </Link>
                </Tooltip>

                {/* Accessible Profile Dropdown */}
                <Dropdown>
                  <DropdownTrigger asChild>
                    <button
                      type="button"
                      className="flex items-center gap-2 rounded-full p-1 hover:bg-[var(--color-bg-elevated)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
                      id="nav-profile"
                      aria-label="Open user menu"
                    >
                      <Avatar
                        src={user?.avatar}
                        name={user?.name}
                        size="sm"
                        online={isConnected}
                      />
                    </button>
                  </DropdownTrigger>

                  <DropdownContent align="end">
                    <DropdownLabel className="pb-2">
                      <p className="font-semibold text-sm text-[var(--color-text-primary)] truncate">
                        {user?.name}
                      </p>
                      <p className="text-xs text-[var(--color-text-muted)] font-mono truncate">
                        @{user?.username}
                      </p>
                    </DropdownLabel>
                    <DropdownSeparator />
                    <DropdownItem onSelect={() => navigate(`/profile/${user?.username}`)}>
                      <User size={15} />
                      <span>Profile</span>
                    </DropdownItem>
                    <DropdownItem onSelect={() => navigate('/bookmarks')}>
                      <Bookmark size={15} />
                      <span>Bookmarks</span>
                    </DropdownItem>
                    <DropdownItem onSelect={() => navigate('/following')}>
                      <Users size={15} />
                      <span>Following</span>
                    </DropdownItem>
                    <DropdownSeparator />
                    <DropdownItem destructive onSelect={handleLogout} id="nav-logout">
                      <LogOut size={15} />
                      <span>Sign out</span>
                    </DropdownItem>
                  </DropdownContent>
                </Dropdown>

                {/* Mobile menu toggle */}
                <button
                  type="button"
                  className="md:hidden btn-ghost p-2 cursor-pointer"
                  onClick={() => setMobileOpen((v) => !v)}
                  aria-label="Toggle menu"
                >
                  {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-ghost text-sm" id="nav-login">
                  Sign in
                </Link>
                <Link to="/register" className="btn-primary text-sm py-2 px-3.5" id="nav-register">
                  Get started
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {mobileOpen && isAuthenticated && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]"
          >
            <div className="p-4 space-y-1">
              <Link
                to="/search"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 btn-ghost w-full"
              >
                <Search size={16} /> Search
              </Link>
              <Link
                to="/create"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 btn-ghost w-full"
              >
                <Plus size={16} /> Write Post
              </Link>
              <Link
                to="/notifications"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 btn-ghost w-full"
              >
                <Bell size={16} /> Notifications
                {unreadCount > 0 && <span className="badge badge-brand ml-auto">{unreadCount}</span>}
              </Link>
              <Link
                to="/bookmarks"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 btn-ghost w-full"
              >
                <Bookmark size={16} /> Bookmarks
              </Link>
              <Link
                to="/following"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 btn-ghost w-full"
              >
                <Users size={16} /> Following
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
