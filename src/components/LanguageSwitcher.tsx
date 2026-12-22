import React, { useState, useEffect, useRef } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { LOCALE_META, SUPPORTED_LOCALES, type Locale } from '../i18n/translations';

interface LanguageSwitcherProps {
  currentLang: Locale;
  ariaLabel: string;
  variant?: 'dropdown' | 'inline';
  onAfterSelect?: () => void;
}

export function navigateToLocale(target: Locale) {
  try {
    localStorage.setItem('xr_lang', target);
  } catch {
    // Ignore storage errors in restricted private browsing
  }
  const targetPath = LOCALE_META[target].path;
  const hash = window.location.hash || '';
  window.location.assign(targetPath + hash);
}

export default function LanguageSwitcher({
  currentLang,
  ariaLabel,
  variant = 'dropdown',
  onAfterSelect,
}: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleSelect = (loc: Locale) => {
    setOpen(false);
    onAfterSelect?.();
    if (loc === currentLang) {
      try {
        localStorage.setItem('xr_lang', loc);
      } catch {
        // Ignore storage errors
      }
      return;
    }
    navigateToLocale(loc);
  };

  if (variant === 'inline') {
    return (
      <div
        role="group"
        aria-label={ariaLabel}
        className="inline-flex items-center gap-1 rounded-lg border border-forest-deep/12 bg-surface/80 p-1"
      >
        {SUPPORTED_LOCALES.map((loc) => {
          const isActive = loc === currentLang;
          return (
            <button
              key={loc}
              type="button"
              onClick={() => handleSelect(loc)}
              aria-pressed={isActive}
              className={`min-h-8 cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                isActive
                  ? 'bg-forest-deep text-white shadow-2xs'
                  : 'text-ink-muted hover:bg-forest-deep/5 hover:text-forest-deep'
              }`}
            >
              {LOCALE_META[loc].label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-haspopup="menu"
        className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-forest-deep/12 bg-surface/80 px-2.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-forest-primary/35 hover:bg-surface hover:text-forest-deep"
      >
        <Globe className="h-3.5 w-3.5 text-forest-primary" aria-hidden="true" />
        <span>{LOCALE_META[currentLang].shortLabel}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="menu"
          className="animate-fade-soft absolute right-0 mt-2 w-36 overflow-hidden rounded-xl border border-forest-deep/12 bg-surface p-1 shadow-lg"
        >
          {SUPPORTED_LOCALES.map((loc) => {
            const isActive = loc === currentLang;
            return (
              <button
                key={loc}
                type="button"
                role="menuitemradio"
                aria-checked={isActive}
                onClick={() => handleSelect(loc)}
                className={`flex min-h-9 w-full cursor-pointer items-center justify-between rounded-lg px-3 py-1.5 text-left text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-sage-soft text-forest-deep'
                    : 'text-ink-muted hover:bg-paper hover:text-forest-deep'
                }`}
              >
                <span>{LOCALE_META[loc].label}</span>
                {isActive && (
                  <Check className="h-3.5 w-3.5 text-forest-primary" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
