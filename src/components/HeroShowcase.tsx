import React, { useState, useEffect } from 'react';
import { Maximize2, X, CheckCircle2, Sparkles } from 'lucide-react';
import { SHOWCASE_SLIDES } from '../config/site';

export default function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const current = SHOWCASE_SLIDES[activeIndex];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  return (
    <div id="demo" className="mx-auto mt-10 max-w-5xl scroll-mt-24 px-4 sm:mt-12 sm:px-6">
      {/* Switcher Pills above app frame */}
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
        {SHOWCASE_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-all sm:text-[13px] ${
                isActive
                  ? 'bg-forest-deep text-white shadow-sm'
                  : 'border border-forest-deep/12 bg-white/80 text-ink-muted hover:border-forest-primary/35 hover:text-forest-deep'
              }`}
            >
              {slide.label}
            </button>
          );
        })}
      </div>

      {/* Studio Framed Desktop Application Window */}
      <div className="window-shadow relative overflow-hidden rounded-2xl border border-forest-deep/12 bg-white">
        {/* Subtle Window Chrome Top Bar */}
        <div className="flex items-center justify-between border-b border-forest-deep/8 bg-[#F9F9F7] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#EB6A5E]/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F4BF4F]/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#61C554]/85" />
            <span className="ml-2.5 hidden text-xs font-medium text-ink-subtle sm:inline">
              小瑞实用笔记 · {current.shortLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-forest-deep/10 bg-white px-2.5 py-1 text-[11px] font-medium text-ink-muted transition-colors hover:border-forest-primary/30 hover:text-forest-deep"
          >
            <Maximize2 className="h-3 w-3" />
            <span>高清放大预览</span>
          </button>
        </div>

        {/* Real App Screenshot */}
        <div
          className="group relative cursor-zoom-in bg-white"
          onClick={() => setLightboxOpen(true)}
          role="button"
          tabIndex={0}
          aria-label={`放大查看 ${current.label}`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setLightboxOpen(true);
            }
          }}
        >
          <img
            key={current.image}
            src={current.image}
            alt={`小瑞实用笔记实景界面 — ${current.label}`}
            className="animate-fade-soft block w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/5 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
        </div>

        {/* Bottom Caption Strip */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-forest-deep/8 bg-[#FAFAF7] px-5 py-3.5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2 text-left">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-forest-primary" />
            <p className="text-xs leading-relaxed text-ink-muted sm:text-[13px]">
              <strong className="font-semibold text-ink">{current.title}：</strong>
              {current.description}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-1.5">
            {current.highlights.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 rounded-full bg-sage-soft px-2.5 py-0.5 text-[11px] font-medium text-forest-deep"
              >
                <CheckCircle2 className="h-3 w-3 text-forest-primary" />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal for full-detail inspection */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/85 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="软件截图高清预览"
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-forest-deep/10 bg-[#F7F6F1] px-4 py-3">
              <div className="flex flex-wrap items-center gap-2">
                {SHOWCASE_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      idx === activeIndex
                        ? 'bg-forest-deep text-white'
                        : 'bg-white text-ink-muted hover:text-ink'
                    }`}
                  >
                    {s.shortLabel}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-ink-muted hover:bg-forest-deep/10 hover:text-ink"
                aria-label="关闭预览"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="overflow-auto bg-white p-2 sm:p-4">
              <img
                src={current.image}
                alt={current.title}
                className="mx-auto max-h-[78vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
