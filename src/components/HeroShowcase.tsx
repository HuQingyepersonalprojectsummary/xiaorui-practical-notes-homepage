import React, { useState, useEffect, useRef } from 'react';
import {
  Maximize2,
  X,
  CheckCircle2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Minus,
  Square,
} from 'lucide-react';
import { SHOWCASE_SLIDES } from '../config/site';
import { XiaoruiLogo } from './SocialIcons';

export interface OptimizedImageAsset {
  src: string;
  width: number;
  height: number;
}

interface HeroShowcaseProps {
  optimizedImages?: Record<string, OptimizedImageAsset>;
}

export default function HeroShowcase({ optimizedImages = {} }: HeroShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const triggerBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const current = SHOWCASE_SLIDES[activeIndex];
  const currentAsset = optimizedImages[current.image];
  const imgSrc = currentAsset?.src ?? current.image;
  const imgWidth = currentAsset?.width ?? 1691;
  const imgHeight = currentAsset?.height ?? 1389;

  const openLightbox = () => setLightboxOpen(true);
  const closeLightbox = () => {
    setLightboxOpen(false);
    requestAnimationFrame(() => triggerBtnRef.current?.focus());
  };

  const showPrev = () =>
    setActiveIndex((prev) => (prev - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length);
  const showNext = () => setActiveIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);

  // Keyboard navigation, focus trap & background scroll lock when lightbox is open
  useEffect(() => {
    if (!lightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        showNext();
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPrev();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen]);

  return (
    <div id="demo" className="mx-auto mt-10 max-w-5xl scroll-mt-24 px-4 sm:mt-12 sm:px-6">
      {/* Accessible Tablist Switcher Pills */}
      <div
        role="tablist"
        aria-label="软件界面实景视图切换"
        className="mb-4 flex flex-wrap items-center justify-center gap-2"
      >
        {SHOWCASE_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="hero-showcase-panel"
              onClick={() => setActiveIndex(idx)}
              className={`min-h-9 cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-all sm:text-[13px] ${
                isActive
                  ? 'bg-forest-deep text-white shadow-sm'
                  : 'border border-forest-deep/12 bg-surface/85 text-ink-muted hover:border-forest-primary/35 hover:text-forest-deep'
              }`}
            >
              {slide.label}
            </button>
          );
        })}
      </div>

      {/* Studio Framed Windows 11 / WinUI 3 Desktop Application Window */}
      <div
        id="hero-showcase-panel"
        role="tabpanel"
        className="window-shadow relative overflow-hidden rounded-2xl border border-forest-deep/12 bg-surface"
      >
        {/* Native WinUI 3 Style Title Bar */}
        <div className="flex items-center justify-between gap-2 border-b border-forest-deep/8 bg-surface-chrome px-3.5 py-2 sm:px-4">
          <div className="flex min-w-0 items-center gap-2">
            <XiaoruiLogo className="h-4 w-4 shrink-0" />
            <span className="truncate text-xs font-medium text-ink-muted">
              小瑞实用笔记 · {current.shortLabel}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              ref={triggerBtnRef}
              type="button"
              onClick={openLightbox}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-forest-deep/12 bg-surface px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-forest-primary/35 hover:text-forest-deep"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>高清放大预览</span>
            </button>
            {/* Subtle WinUI decorative window controls on desktop */}
            <div
              className="hidden items-center gap-2 pl-2 text-ink-subtle/70 sm:flex"
              aria-hidden="true"
            >
              <Minus className="h-3.5 w-3.5" />
              <Square className="h-2.5 w-2.5" />
              <X className="h-3.5 w-3.5" />
            </div>
          </div>
        </div>

        {/* Semantic Button Wrapper for Real App Screenshot */}
        <button
          type="button"
          onClick={openLightbox}
          aria-label={`高清放大查看：${current.label}`}
          className="group relative block w-full cursor-zoom-in bg-surface text-left"
        >
          <img
            key={imgSrc}
            src={imgSrc}
            width={imgWidth}
            height={imgHeight}
            alt={`小瑞实用笔记实景界面 — ${current.label}`}
            className="animate-fade-soft block h-auto w-full object-cover"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/5 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            aria-hidden="true"
          />
        </button>

        {/* Bottom Caption Strip */}
        <div
          aria-live="polite"
          className="flex flex-col items-start justify-between gap-3 border-t border-forest-deep/8 bg-surface-subtle px-5 py-3.5 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-2 text-left">
            <Sparkles
              className="mt-0.5 h-4 w-4 shrink-0 text-forest-primary"
              aria-hidden="true"
            />
            <p className="text-xs leading-relaxed text-ink-muted sm:text-[13px]">
              <strong className="font-semibold text-ink">{current.title}：</strong>
              {current.description}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-1.5">
            {current.highlights.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 rounded-full bg-sage-soft px-2.5 py-0.5 text-xs font-medium text-forest-deep"
              >
                <CheckCircle2 className="h-3 w-3 text-forest-primary" aria-hidden="true" />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal with Prev/Next Touch Controls */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/85 p-3 backdrop-blur-sm sm:p-8"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="软件截图高清预览"
        >
          <div
            ref={dialogRef}
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 border-b border-forest-deep/10 bg-paper px-4 py-3">
              <div className="flex flex-wrap items-center gap-2">
                {SHOWCASE_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={idx === activeIndex}
                    className={`min-h-9 cursor-pointer rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
                      idx === activeIndex
                        ? 'bg-forest-deep text-white'
                        : 'border border-forest-deep/10 bg-surface text-ink-muted hover:text-ink'
                    }`}
                  >
                    {s.shortLabel}
                  </button>
                ))}
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeLightbox}
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-forest-deep/10 hover:text-ink"
                aria-label="关闭高清预览"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative overflow-auto bg-surface p-2 sm:p-4">
              <img
                src={imgSrc}
                width={imgWidth}
                height={imgHeight}
                alt={current.title}
                className="mx-auto max-h-[72vh] w-auto rounded-lg object-contain"
              />
            </div>

            {/* Bottom Navigation Bar for Mobile/Touch & Keyboard Hint */}
            <div className="flex items-center justify-between border-t border-forest-deep/10 bg-surface-subtle px-4 py-2.5">
              <button
                type="button"
                onClick={showPrev}
                className="inline-flex min-h-10 cursor-pointer items-center gap-1 rounded-lg border border-forest-deep/12 bg-surface px-3 py-1.5 text-xs font-semibold text-forest-deep transition-colors hover:bg-sage-soft"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>上一张</span>
              </button>
              <span className="text-xs font-medium text-ink-subtle">
                {activeIndex + 1} / {SHOWCASE_SLIDES.length} · {current.shortLabel}
              </span>
              <button
                type="button"
                onClick={showNext}
                className="inline-flex min-h-10 cursor-pointer items-center gap-1 rounded-lg border border-forest-deep/12 bg-surface px-3 py-1.5 text-xs font-semibold text-forest-deep transition-colors hover:bg-sage-soft"
              >
                <span>下一张</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
