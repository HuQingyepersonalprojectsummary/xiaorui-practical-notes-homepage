import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import type { OptimizedImageAsset } from './HeroShowcase';

interface FeatureShowcaseProps {
  lang?: Locale;
  optimizedImages?: Record<string, OptimizedImageAsset>;
}

export default function FeatureShowcase({
  lang = 'zh',
  optimizedImages = {},
}: FeatureShowcaseProps) {
  const t = TRANSLATIONS[lang].features;
  const tabs = t.tabs;

  const [activeId, setActiveId] = useState<string>(tabs[0].id);
  const activeFeature = tabs.find((f) => f.id === activeId) ?? tabs[0];
  const activeAsset = optimizedImages[activeFeature.image];
  const imgSrc = activeAsset?.src ?? activeFeature.image;
  const imgWidth = activeAsset?.width ?? 1691;
  const imgHeight = activeAsset?.height ?? 1389;

  return (
    <section id="features" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left: Editorial Copy + Accessible Interactive Accordion */}
        <div className="lg:col-span-5">
          <h2 className="font-editorial text-balance text-3xl font-semibold leading-[1.2] text-forest-deep sm:text-4xl">
            {t.headingLine1}
            <br />
            {t.headingLine2}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
            {t.intro}
          </p>

          <div className="mt-8 divide-y divide-forest-deep/12 border-t border-b border-forest-deep/12">
            {tabs.map((item) => {
              const isOpen = item.id === activeId;
              const panelId = `feature-panel-${item.id}`;
              return (
                <div key={item.id} className="py-4">
                  <button
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex min-h-10 w-full cursor-pointer items-center justify-between gap-4 rounded-lg text-left"
                  >
                    <span
                      className={`text-[15px] font-semibold transition-colors ${
                        isOpen ? 'text-forest-primary' : 'text-ink hover:text-forest-primary'
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="shrink-0 text-ink-subtle" aria-hidden="true">
                      {isOpen ? (
                        <Minus className="h-4 w-4 text-forest-primary" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p
                      id={panelId}
                      className="animate-fade-soft mt-2.5 pr-6 text-[13.5px] leading-relaxed text-ink-muted"
                    >
                      {item.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Soft Sage Rounded Backdrop + Real App Screenshot */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sage-frame-start via-sage-frame-mid to-sage-frame-end p-5 sm:p-8">
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-surface/90 px-3 py-1 text-xs font-medium text-forest-deep shadow-xs backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-forest-primary" aria-hidden="true" />
                {activeFeature.badge}
              </span>
              <span className="hidden text-xs font-medium text-forest-deep/75 sm:inline">
                {t.realScreenshotLabel}
              </span>
            </div>

            <div className="window-shadow relative overflow-hidden rounded-xl border border-forest-deep/10 bg-surface">
              <img
                key={`${activeFeature.id}-${imgSrc}`}
                src={imgSrc}
                width={imgWidth}
                height={imgHeight}
                loading="lazy"
                alt={activeFeature.title}
                className={`animate-fade-soft aspect-[16/12.5] w-full object-cover transition-transform duration-500 ${activeFeature.imageTransform}`}
              />
              <div
                aria-live="polite"
                className="flex items-center justify-between border-t border-forest-deep/8 bg-surface-subtle/95 px-4 py-2 text-xs text-ink-muted"
              >
                <span className="font-medium text-forest-deep">
                  {t.spotlightPrefix}
                  {activeFeature.spotlight}
                </span>
                <span className="hidden text-ink-subtle sm:inline">{t.winuiBadge}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
