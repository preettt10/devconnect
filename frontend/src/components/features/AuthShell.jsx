// src/components/features/AuthShell.jsx
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Code2, Sun, Moon, Terminal, Sparkles, GitBranch } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext.jsx';

const AuthShell = ({ title, subtitle, children }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] grid lg:grid-cols-2 relative overflow-hidden">
      {/* Top-right theme toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle color theme"
        className="fixed top-4 right-4 z-30 btn-ghost p-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)]/80 backdrop-blur-md cursor-pointer"
      >
        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      {/* Left panel — Developer showcase (desktop) */}
      <div className="hidden lg:flex flex-col justify-between p-12 relative border-r border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.16),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(16,185,129,0.1),transparent_45%)] pointer-events-none" />

        <Link to="/" className="relative flex items-center gap-2.5 w-fit">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/30">
            <Code2 size={20} className="text-white" />
          </div>
          <span className="text-xl font-bold gradient-text">DevConnect</span>
        </Link>

        <div className="relative space-y-6 max-w-md">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/25 bg-indigo-500/10 text-indigo-400 text-xs font-mono">
            <Sparkles size={13} />
            <span>Built for builders</span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight leading-tight">
            Ship ideas, share code, and grow with{' '}
            <span className="gradient-text">fellow developers.</span>
          </h2>

          <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
            Publish technical deep-dives with syntax-highlighted snippets, follow engineers you admire, and get real-time feedback.
          </p>

          {/* Terminal preview card */}
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 font-mono text-xs shadow-[var(--shadow-card)] space-y-2">
            <div className="flex items-center gap-1.5 pb-2 border-b border-[var(--color-border)] text-[var(--color-text-muted)]">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
              <Terminal size={12} className="ml-2" />
              <span>devconnect.ts</span>
            </div>
            <p className="text-[var(--color-text-secondary)]">
              <span className="text-indigo-400">const</span> community ={' '}
              <span className="text-emerald-400">await</span> connect(&#123;
            </p>
            <p className="pl-4 text-[var(--color-text-muted)]">
              stack: [<span className="text-amber-400">'MERN'</span>,{' '}
              <span className="text-amber-400">'Socket.io'</span>],
            </p>
            <p className="pl-4 text-[var(--color-text-muted)]">
              realtime: <span className="text-indigo-400">true</span>,
            </p>
            <p className="text-[var(--color-text-secondary)]">&#125;);</p>
          </div>
        </div>

        <div className="relative flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
          <GitBranch size={14} className="text-indigo-400" />
          <span>Open developer network · Real-time notifications · Markdown + Code</span>
        </div>
      </div>

      {/* Right panel — Auth form */}
      <div className="flex items-center justify-center p-4 sm:p-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md"
        >
          <div className="text-center lg:text-left mb-7">
            <Link to="/" className="inline-flex lg:hidden items-center gap-2.5 justify-center mb-5">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                <Code2 size={22} className="text-white" />
              </div>
              <span className="text-2xl font-bold gradient-text">DevConnect</span>
            </Link>
            <h1 className="text-2xl font-bold tracking-tight text-[var(--color-text-primary)]">
              {title}
            </h1>
            {subtitle && (
              <p className="text-sm text-[var(--color-text-muted)] mt-1">{subtitle}</p>
            )}
          </div>

          <div className="card p-6 sm:p-8 shadow-[var(--shadow-card)]">{children}</div>
        </motion.div>
      </div>
    </div>
  );
};

export default AuthShell;
