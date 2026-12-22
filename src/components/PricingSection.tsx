import React, { useState, useEffect, useRef } from 'react';
import {
  Check,
  Plus,
  Minus,
  X,
  ExternalLink,
  Copy,
  CheckCheck,
  Download,
  ShoppingBag,
  Sparkles,
  ShieldCheck,
  HardDrive,
  BadgeCheck,
  Mail,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { TRANSLATIONS, type Locale, type PricingTierCopy } from '../i18n/translations';

interface PricingSectionProps {
  lang?: Locale;
}

export default function PricingSection({ lang = 'zh' }: PricingSectionProps) {
  const dict = TRANSLATIONS[lang];
  const t = dict.pricing;
  const tiers = t.tiers;

  const [policyOpen, setPolicyOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<PricingTierCopy | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const openModal = (tier: PricingTierCopy, triggerEl: HTMLButtonElement) => {
    triggerBtnRef.current = triggerEl;
    setCopyStatus('idle');
    setSelectedTier(tier);
  };

  const closeModal = () => {
    setSelectedTier(null);
    requestAnimationFrame(() => triggerBtnRef.current?.focus());
  };

  useEffect(() => {
    if (!selectedTier) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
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
  }, [selectedTier]);

  const handleCopyWechat = async () => {
    const text = SITE_CONFIG.socials.wechatId;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (!ok) throw new Error('Copy failed');
      }
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 2400);
    } catch {
      setCopyStatus('error');
      setTimeout(() => setCopyStatus('idle'), 3000);
    }
  };

  return (
    <section id="pricing" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-editorial text-balance text-3xl font-semibold text-forest-deep sm:text-4xl">
            {t.heading}
          </h2>
          <p className="mt-3.5 text-[15px] leading-relaxed text-ink-muted">
            {t.subtitleParts.beforeTrial}
            <strong className="font-semibold text-forest-deep">
              {t.subtitleParts.trialStrong}
            </strong>
            {t.subtitleParts.beforeAnnual}
            <strong className="font-semibold text-forest-deep">
              {t.subtitleParts.annualStrong}
            </strong>
            {t.subtitleParts.beforeLifetime}
            <strong className="font-semibold text-forest-deep">
              {t.subtitleParts.lifetimeStrong}
            </strong>
            {t.subtitleParts.afterLifetime}
          </p>

          {/* Compact Single-Line Trust Caption */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck className="h-3.5 w-3.5 text-forest-primary" aria-hidden="true" />
              {t.trust.signed}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-forest-primary" aria-hidden="true" />
              <a
                href={dict.offline.privacyHref}
                className="underline decoration-forest-primary/35 underline-offset-2 transition-colors hover:text-forest-primary"
              >
                {t.trust.privacy}
              </a>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <HardDrive className="h-3.5 w-3.5 text-forest-primary" aria-hidden="true" />
              {t.trust.noLockIn}
            </span>
          </div>
        </div>

        {/* 3-Column Pricing Grid */}
        <div className="mt-9 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
          {tiers.map((tier) => {
            const isHighlighted = Boolean(tier.highlighted);

            return (
              <div
                key={tier.id}
                className={`relative flex flex-col justify-between rounded-2xl p-7 transition-transform duration-200 ${
                  isHighlighted
                    ? 'dark-surface pro-card-shadow bg-forest-deep text-white lg:-my-3 lg:py-9'
                    : 'card-shadow border border-forest-deep/10 bg-surface text-ink'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`text-[15px] font-semibold ${
                        isHighlighted ? 'text-white' : 'text-ink'
                      }`}
                    >
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold tracking-wide ${
                          isHighlighted
                            ? 'bg-gold text-forest-deep'
                            : 'bg-sage-soft text-forest-primary'
                        }`}
                      >
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-baseline gap-1.5">
                    <span
                      className={`font-editorial text-4xl font-semibold tracking-tight sm:text-[44px] ${
                        isHighlighted ? 'text-white' : 'text-forest-deep'
                      }`}
                    >
                      ¥{tier.price}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        isHighlighted ? 'text-forest-ink' : 'text-ink-subtle'
                      }`}
                    >
                      {tier.unit}
                    </span>
                    {tier.originalPrice && (
                      <span
                        className={`ml-1.5 text-sm line-through ${
                          isHighlighted ? 'text-white/65' : 'text-ink-subtle'
                        }`}
                      >
                        {t.originalPricePrefix}
                        {tier.originalPrice}
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-1.5 text-xs ${
                      isHighlighted ? 'text-mint' : 'text-ink-subtle'
                    }`}
                  >
                    {tier.priceNote}
                  </p>

                  <div
                    className={`my-5 h-px w-full ${
                      isHighlighted ? 'bg-white/15' : 'bg-forest-deep/8'
                    }`}
                  />

                  <p
                    className={`text-[13.5px] leading-relaxed ${
                      isHighlighted ? 'text-forest-ink' : 'text-ink-muted'
                    }`}
                  >
                    {tier.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[13px] leading-snug"
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isHighlighted ? 'text-mint' : 'text-forest-primary'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={
                            isHighlighted ? 'text-white/90' : 'text-ink-muted'
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={(e) => openModal(tier, e.currentTarget)}
                    className={`flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-[14px] font-semibold transition-all active:scale-[0.99] ${
                      isHighlighted
                        ? 'bg-surface text-forest-deep shadow-sm hover:bg-surface-hover'
                        : 'bg-forest-deep text-white hover:bg-forest-primary'
                    }`}
                  >
                    {tier.id === 'trial' ? (
                      <Download className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{tier.ctaText}</span>
                  </button>
                  {tier.id === 'trial' && (
                    <p className="mt-2.5 text-center text-xs text-ink-subtle">
                      {t.trialFootnote}
                    </p>
                  )}
                  {tier.id === 'lifetime' && (
                    <p className="mt-2.5 text-center text-xs text-forest-ink-muted">
                      {t.lifetimeFootnote}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Caption & Expandable Licensing Accordion */}
        <p className="mt-6 text-center text-xs text-ink-subtle">
          {t.storeCaptionPrefix}
          <a
            href={SITE_CONFIG.downloads.microsoftStore}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-forest-primary underline underline-offset-2 hover:text-forest-deep"
          >
            {t.storeName}
          </a>
          {t.storeCaptionSuffix}
        </p>

        <div className="mx-auto mt-6 max-w-3xl border-t border-b border-forest-deep/12">
          <button
            type="button"
            onClick={() => setPolicyOpen((prev) => !prev)}
            aria-expanded={policyOpen}
            aria-controls="licensing-policy-panel"
            className="flex min-h-12 w-full cursor-pointer items-center justify-between py-3.5 text-left text-[13.5px] font-semibold text-ink hover:text-forest-primary"
          >
            <span>{t.policyTrigger}</span>
            {policyOpen ? (
              <Minus className="h-4 w-4 text-forest-primary" aria-hidden="true" />
            ) : (
              <Plus className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
            )}
          </button>
          {policyOpen && (
            <div
              id="licensing-policy-panel"
              className="animate-fade-soft grid grid-cols-1 gap-4 pb-5 text-[13px] leading-relaxed text-ink-muted sm:grid-cols-3"
            >
              {t.policies.map((pol) => (
                <div key={pol.title}>
                  <strong className="block font-semibold text-ink">{pol.title}</strong>
                  {pol.body}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Accessible Purchase / Trial Modal */}
      {selectedTier && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/75 p-4 backdrop-blur-sm"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pricing-modal-title"
        >
          <div
            ref={dialogRef}
            className="animate-fade-soft relative flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-forest-deep/12 bg-paper shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex shrink-0 items-start justify-between border-b border-forest-deep/10 bg-surface px-6 py-5">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-sage-soft px-2.5 py-0.5 text-xs font-semibold text-forest-primary">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {selectedTier.modalTag}
                </span>
                <h3
                  id="pricing-modal-title"
                  className="font-editorial mt-1.5 text-2xl font-semibold text-forest-deep"
                >
                  {selectedTier.name}
                  {selectedTier.id !== 'trial' && (
                    <span className="ml-2 font-sans text-lg font-bold text-forest-primary">
                      ¥{selectedTier.price}
                      <span className="ml-0.5 text-xs font-medium text-ink-subtle">
                        {selectedTier.unit}
                      </span>
                    </span>
                  )}
                  {selectedTier.originalPrice && (
                    <span className="ml-2 font-sans text-sm font-normal text-ink-subtle line-through">
                      {t.originalPricePrefix}
                      {selectedTier.originalPrice}
                    </span>
                  )}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeModal}
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-forest-deep/8 hover:text-ink"
                aria-label={t.modal.closeLabel}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto p-6">
              {selectedTier.id === 'trial' ? (
                <div className="space-y-3.5">
                  <p className="text-[13.5px] leading-relaxed text-ink-muted">
                    {t.modal.trialLeadBefore}
                    <strong className="font-semibold text-forest-deep">
                      {t.modal.trialLeadStrong}
                    </strong>
                    {t.modal.trialLeadAfter}
                  </p>
                  <a
                    href={SITE_CONFIG.downloads.microsoftStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-forest-deep px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-forest-primary"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{t.modal.trialDownloadBtn}</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                  </a>
                  <div className="rounded-xl border border-forest-deep/10 bg-surface p-4 text-xs leading-relaxed text-ink-muted">
                    {t.modal.trialSocialLead}
                    <a
                      href={SITE_CONFIG.socials.xiaohongshu.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-xhs-text underline underline-offset-2"
                    >
                      {dict.community.xhsName}
                    </a>
                    ,{' '}
                    <a
                      href={SITE_CONFIG.socials.bilibili.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-bilibili-text underline underline-offset-2"
                    >
                      {dict.community.bilibiliName}
                    </a>
                    {t.modal.trialSocialOr}
                    <a
                      href={SITE_CONFIG.socials.weibo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-weibo-text underline underline-offset-2"
                    >
                      {dict.community.weiboName}
                    </a>
                    .
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <ol className="grid grid-cols-3 gap-2 rounded-xl border border-forest-deep/10 bg-surface p-3 text-center text-xs">
                    {t.modal.steps.map((step, i) => (
                      <li key={step} className="rounded-lg bg-paper p-2">
                        <span className="font-mono font-bold text-forest-primary">
                          0{i + 1}
                        </span>
                        <div className="mt-0.5 font-medium text-ink">{step}</div>
                      </li>
                    ))}
                  </ol>

                  <a
                    href={SITE_CONFIG.downloads.microsoftStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-forest-deep/12 bg-surface p-4 transition-all hover:border-forest-primary/40 hover:shadow-sm"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-ink group-hover:text-forest-primary">
                          {t.modal.channelName}
                        </span>
                        <span className="rounded-full bg-sage-soft px-2.5 py-0.5 text-xs font-semibold text-forest-deep">
                          {t.modal.channelBadge}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                        {t.modal.channelDesc}
                      </p>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-ink-subtle group-hover:text-forest-primary"
                      aria-hidden="true"
                    />
                  </a>

                  <div className="space-y-2.5 rounded-xl border border-dashed border-forest-deep/20 bg-paper-warm/70 px-4 py-3 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-semibold text-forest-deep">
                          {t.modal.wechatLabel}
                        </span>
                        <span className="ml-1 font-mono text-ink-muted">
                          {SITE_CONFIG.socials.wechatId}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyWechat}
                        className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-surface px-3 py-1.5 font-semibold text-forest-deep shadow-xs transition-colors hover:bg-sage-soft"
                      >
                        {copyStatus === 'copied' ? (
                          <>
                            <CheckCheck className="h-3.5 w-3.5 text-forest-primary" aria-hidden="true" />
                            <span>{t.modal.copiedBtn}</span>
                          </>
                        ) : copyStatus === 'error' ? (
                          <span className="text-xhs-text">{t.modal.copyErrorBtn}</span>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t.modal.copyBtn}</span>
                          </>
                        )}
                      </button>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-forest-deep/10 pt-2.5">
                      <div>
                        <span className="font-semibold text-forest-deep">
                          {t.modal.emailLabel}
                        </span>
                        <span className="ml-1 font-mono text-ink-muted">
                          {SITE_CONFIG.socials.email}
                        </span>
                      </div>
                      <a
                        href={SITE_CONFIG.getMailtoHref(
                          `${t.modal.emailSubjectPrefix}${selectedTier.name}`,
                          `${t.modal.emailBodyPrefix}${selectedTier.name}\n\n`
                        )}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-forest-primary px-3 py-1.5 font-semibold text-white shadow-xs transition-colors hover:bg-forest-deep"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.modal.emailBtn}</span>
                      </a>
                    </div>
                    <span className="sr-only" aria-live="polite">
                      {copyStatus === 'copied'
                        ? t.modal.copiedAria
                        : copyStatus === 'error'
                          ? t.modal.copyErrorAria
                          : ''}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
