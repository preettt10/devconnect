// src/components/ui/CodeBlock.jsx
import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { cn } from '../../lib/utils.js';

const KEYWORDS = new Set([
  'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while',
  'import', 'export', 'from', 'default', 'async', 'await', 'try', 'catch',
  'class', 'extends', 'new', 'typeof', 'true', 'false', 'null', 'undefined',
  'def', 'elif', 'in', 'not', 'and', 'or', 'None', 'True', 'False', 'interface', 'type',
]);

const highlightLine = (line) => {
  // Simple tokenizer for comments, strings, numbers, and keywords
  const tokens = line.split(/(\/\/.*$|#.*$|`[^`]*`|'[^']*'|"[^"]*"|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g);
  return tokens.map((token, idx) => {
    if (!token) return null;
    if (token.startsWith('//') || (token.startsWith('#') && !token.startsWith('#!'))) {
      return <span key={idx} className="text-[var(--color-text-muted)] italic">{token}</span>;
    }
    if (
      (token.startsWith("'") && token.endsWith("'")) ||
      (token.startsWith('"') && token.endsWith('"')) ||
      (token.startsWith('`') && token.endsWith('`'))
    ) {
      return <span key={idx} className="text-emerald-400">{token}</span>;
    }
    if (/^\d+(?:\.\d+)?$/.test(token)) {
      return <span key={idx} className="text-amber-400">{token}</span>;
    }
    if (KEYWORDS.has(token)) {
      return <span key={idx} className="text-indigo-400 font-medium">{token}</span>;
    }
    return <span key={idx}>{token}</span>;
  });
};

const CodeBlock = ({ code = '', language = 'code', compact = false, className = '' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const lines = code.replace(/\n$/, '').split('\n');
  const displayLines = compact ? lines.slice(0, 6) : lines;

  return (
    <div
      className={cn(
        'rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] overflow-hidden font-mono text-xs',
        className
      )}
    >
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-[var(--color-border)] bg-[var(--color-bg-elevated)]/60">
        <div className="flex items-center gap-2 text-[var(--color-text-muted)]">
          <Terminal size={12} className="text-indigo-400" />
          <span className="uppercase tracking-wider text-[10px] font-semibold">
            {language || 'code'}
          </span>
        </div>
        {!compact && (
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 text-[11px] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer"
            aria-label="Copy code"
          >
            {copied ? (
              <>
                <Check size={12} className="text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy size={12} />
                <span>Copy</span>
              </>
            )}
          </button>
        )}
      </div>

      <pre className="p-3.5 overflow-x-auto leading-relaxed text-[var(--color-text-primary)] !bg-transparent !border-0 !m-0">
        <code>
          {displayLines.map((line, i) => (
            <div key={i} className="table-row">
              {!compact && (
                <span className="table-cell pr-4 text-right select-none text-[var(--color-text-muted)]/60 w-7">
                  {i + 1}
                </span>
              )}
              <span className="table-cell whitespace-pre">{highlightLine(line)}</span>
            </div>
          ))}
          {compact && lines.length > 6 && (
            <div className="text-[var(--color-text-muted)] mt-1">
              ... +{lines.length - 6} more lines
            </div>
          )}
        </code>
      </pre>
    </div>
  );
};

export default CodeBlock;
