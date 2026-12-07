import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { links } from '@dave-kav/config';
import { Command } from '../types/common';
import './CommandPalette.css';
import { track } from '../../../../shared/analytics/client';

// Palette actions that are really CV or contact clicks get counted as those.
const trackCommand = (id: string) => {
  if (id === 'cv') track('cv_download', 'cv', 'palette');
  else if (id === 'github' || id === 'linkedin' || id === 'email') track('contact_click', id, 'palette');
  else track('palette_command', id, 'palette');
};

const HISTORY_KEY = 'command-palette-history';
const MAX_HISTORY = 10;
const LISTBOX_ID = 'command-palette-listbox';
const optionId = (id: string) => `command-palette-option-${id}`;

const openInNewTab = (url: string) => window.open(url, '_blank', 'noopener,noreferrer');

/** Filter commands by query, then put recently used ones first. */
export const rankCommands = (commands: Command[], query: string, history: string[]): Command[] => {
  const lowerQuery = query.trim().toLowerCase();
  const filtered = lowerQuery
    ? commands.filter(
        (cmd) => cmd.label.toLowerCase().includes(lowerQuery) || cmd.id.toLowerCase().includes(lowerQuery)
      )
    : commands;

  if (history.length === 0) return filtered;

  const rank = (id: string) => {
    const i = history.indexOf(id);
    return i === -1 ? Number.POSITIVE_INFINITY : i;
  };
  return [...filtered].sort((a, b) => {
    const diff = rank(a.id) - rank(b.id);
    return Number.isNaN(diff) ? 0 : diff;
  });
};

const CommandPalette: React.FC = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const [history, setHistory] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(HISTORY_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const baseCommands = useMemo<Command[]>(
    () => [
      { id: 'blogs', label: 'Read Blog', icon: '✎', action: () => navigate('/blogs') },
      { id: 'terminal', label: 'Open Terminal', icon: '>_', action: () => openInNewTab(links.terminal) },
      { id: 'github', label: 'View GitHub', icon: '{}', action: () => openInNewTab(links.github) },
      { id: 'linkedin', label: 'View LinkedIn', icon: 'in', action: () => openInNewTab(links.linkedin) },
      { id: 'email', label: 'Send Email', icon: '@', action: () => { window.location.href = links.mailto; } },
      { id: 'cv', label: 'Download CV', icon: '↓', action: () => openInNewTab(links.cv) },
    ],
    [navigate]
  );

  const commands = useMemo(
    () => rankCommands(baseCommands, query, history),
    [baseCommands, history, query]
  );

  const open = useCallback(() => {
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    setQuery('');
    setSelectedIndex(0);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery('');
    // Put keyboard focus back where it was before the palette opened.
    returnFocusRef.current?.focus?.();
    returnFocusRef.current = null;
  }, []);

  const addToHistory = useCallback((commandId: string) => {
    setHistory((prev) => {
      const updated = [commandId, ...prev.filter((id) => id !== commandId)].slice(0, MAX_HISTORY);
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
      } catch {}
      return updated;
    });
  }, []);

  const runCommand = useCallback(
    (command: Command) => {
      addToHistory(command.id);
      trackCommand(command.id);
      close();
      command.action();
    },
    [addToHistory, close]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isTyping = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) close();
        else open();
        return;
      }

      // `.` opens the terminal site (only when not typing and the palette is closed)
      if (e.key === '.' && !isTyping && !isOpen && !e.metaKey && !e.ctrlKey && !e.altKey) {
        track('palette_command', 'terminal-shortcut', 'keyboard');
        openInNewTab(links.terminal);
        return;
      }

      if (!isOpen) return;

      switch (e.key) {
        case 'Escape':
          e.preventDefault();
          close();
          break;
        case 'Tab':
          // Keep focus inside the dialog; the input drives all interaction.
          e.preventDefault();
          inputRef.current?.focus();
          break;
        case 'ArrowDown':
          e.preventDefault();
          if (commands.length) setSelectedIndex((prev) => (prev + 1) % commands.length);
          break;
        case 'ArrowUp':
          e.preventDefault();
          if (commands.length) setSelectedIndex((prev) => (prev - 1 + commands.length) % commands.length);
          break;
        case 'Enter':
          if (commands[selectedIndex]) {
            e.preventDefault();
            runCommand(commands[selectedIndex]);
          }
          break;
      }
    },
    [isOpen, open, close, selectedIndex, commands, runCommand]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Reset selection when filtered results change
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const activeCommand = commands[selectedIndex];

  return (
    <>
      {/* Mobile trigger button */}
      <button
        type="button"
        className="command-palette__mobile-trigger"
        onClick={open}
        aria-label="Open command menu"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <span aria-hidden="true">⌘</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="command-palette__overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
              aria-hidden="true"
            />
            <motion.div
              className="command-palette"
              role="dialog"
              aria-modal="true"
              aria-label="Command menu"
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.15 }}
            >
              <div className="command-palette__header">
                <span className="command-palette__search-icon" aria-hidden="true">⌘</span>
                <input
                  ref={inputRef}
                  type="text"
                  className="command-palette__input"
                  placeholder="Search actions..."
                  aria-label="Search actions"
                  role="combobox"
                  aria-expanded="true"
                  aria-autocomplete="list"
                  aria-controls={LISTBOX_ID}
                  aria-activedescendant={activeCommand ? optionId(activeCommand.id) : undefined}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <kbd aria-hidden="true">esc</kbd>
              </div>
              {commands.length === 0 ? (
                <p className="command-palette__empty" role="status">No matching commands</p>
              ) : (
                <ul className="command-palette__list" id={LISTBOX_ID} role="listbox" aria-label="Actions">
                  {commands.map((cmd, index) => (
                    <li
                      key={cmd.id}
                      id={optionId(cmd.id)}
                      role="option"
                      aria-selected={index === selectedIndex}
                      className={`command-palette__option${index === selectedIndex ? ' selected' : ''}`}
                      onClick={() => runCommand(cmd)}
                      onMouseEnter={() => setSelectedIndex(index)}
                    >
                      <span className="command-palette__icon" aria-hidden="true">{cmd.icon}</span>
                      <span>{cmd.label}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default CommandPalette;
