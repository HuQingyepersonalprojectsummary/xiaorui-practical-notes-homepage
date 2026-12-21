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
import { PRICING_TIERS, SITE_CONFIG, type PricingTier } from '../config/site';

export default function PricingSection() {
  const [policyOpen, setPolicyOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<PricingTier | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const openModal = (tier: PricingTier, triggerEl: HTMLButtonElement) => {
    triggerBtnRef.current = triggerEl;
    setCopyStatus('idle');
    setSelectedTier(tier);
  };

  const closeModal = () => {
    setSelectedTier(null);
    requestAnimationFrame(() => triggerBtnRef.current?.focus());
  };

  // Accessible Escape, Tab focus trap & body scroll lock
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
    <section id="pricing" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-editorial text-balance text-3xl font-semibold text-forest-deep sm:text-4xl">
            简单透明定价，先试 7 天再决定
          </h2>
          <p className="mt-3.5 text-[15px] leading-relaxed text-ink-muted">
            下载即可享受 <strong className="font-semibold text-forest-deep">7 天全功能免费试用</strong>。试用满意后，可选择超轻量的 <strong className="font-semibold text-forest-deep">¥28 / 年订阅</strong>，或趁早鸟期以 <strong className="font-semibold text-forest-deep">¥108 一次买断终身使用</strong>。
          </p>

          {/* Early-Bird Highlight Pill */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-gold/45 bg-gold/15 px-4 py-1.5 text-xs font-semibold text-forest-deep">
            <Sparkles className="h-3.5 w-3.5 text-forest-primary" aria-hidden="true" />
            <span>限时早鸟优惠：终身买断价 ¥108（原价 ¥168）· 一次买断永久使用，无续费焦虑</span>
          </div>
        </div>

        {/* Store Compliance & Trust Strip before Pricing Cards */}
        <div className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-2.5 rounded-2xl border border-forest-deep/10 bg-surface/85 p-3.5 text-xs text-ink-muted shadow-2xs sm:grid-cols-3">
          <div className="flex items-center justify-center gap-2 rounded-xl bg-paper/70 px-3 py-2">
            <BadgeCheck className="h-4 w-4 shrink-0 text-forest-primary" aria-hidden="true" />
            <span className="font-medium text-ink">微软商店官方数字签名</span>
          </div>
          <div className="flex items-center justify-center gap-2 rounded-xl bg-paper/70 px-3 py-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-forest-primary" aria-hidden="true" />
            <a
              href="/privacy"
              className="font-medium text-ink underline decoration-forest-primary/35 underline-offset-2 transition-colors hover:text-forest-primary"
            >
              零账号零遥测 · 隐私政策公开
            </a>
          </div>
          <div className="flex items-center justify-center gap-2 rounded-xl bg-paper/70 px-3 py-2">
            <HardDrive className="h-4 w-4 shrink-0 text-forest-primary" aria-hidden="true" />
            <span className="font-medium text-ink">到期绝不锁数据 · 随时导出</span>
          </div>
        </div>

        {/* 3-Column Pricing Grid */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
          {PRICING_TIERS.map((tier) => {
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
                  {/* Top Row: Name + Optional Badge */}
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

                  {/* Price */}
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
                        原价 ¥{tier.originalPrice}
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

                  {/* Divider */}
                  <div
                    className={`my-5 h-px w-full ${
                      isHighlighted ? 'bg-white/15' : 'bg-forest-deep/8'
                    }`}
                  />

                  {/* Summary */}
                  <p
                    className={`text-[13.5px] leading-relaxed ${
                      isHighlighted ? 'text-forest-ink' : 'text-ink-muted'
                    }`}
                  >
                    {tier.summary}
                  </p>

                  {/* Feature List */}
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

                {/* CTA Button */}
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
                      Microsoft Store 官方发行 · Windows 10 / 11 (x64)
                    </p>
                  )}
                  {tier.id === 'lifetime' && (
                    <p className="mt-2.5 text-center text-xs text-forest-ink-muted">
                      早鸟名额有限，后续将恢复原价 ¥168
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Caption & Expandable Licensing Accordion */}
        <p className="mt-6 text-center text-xs text-ink-subtle">
          已正式上架{' '}
          <a
            href={SITE_CONFIG.downloads.microsoftStore}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-forest-primary underline underline-offset-2 hover:text-forest-deep"
          >
            Microsoft Store（微软应用商店）
          </a>{' '}
          · 官方数字签名零拦截，支持全球 240 个市场与自动增量更新
        </p>

        <div className="mx-auto mt-6 max-w-3xl border-t border-b border-forest-deep/12">
          <button
            type="button"
            onClick={() => setPolicyOpen((prev) => !prev)}
            aria-expanded={policyOpen}
            aria-controls="licensing-policy-panel"
            className="flex min-h-12 w-full cursor-pointer items-center justify-between py-3.5 text-left text-[13.5px] font-semibold text-ink hover:text-forest-primary"
          >
            <span>7 天免费试用、早鸟终身买断与数据安全保障说明</span>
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
              <div>
                <strong className="block font-semibold text-ink">7 天完整免费试用</strong>
                安装即可免费体验全部写作、加密与同步功能 7 天，确认契合你的日常与创作习惯后再决定付费。
              </div>
              <div>
                <strong className="block font-semibold text-ink">早鸟 ¥108 终身有效</strong>
                早鸟期一次买断即可永久使用，无需按年续费；后续版本常规更新同样持续免费获取。
              </div>
              <div>
                <strong className="block font-semibold text-ink">数据永不锁定</strong>
                即便 7 天试用或年度订阅到期，您本机加密库中的全部文档依然 100% 可自由查阅、检索与导出。
              </div>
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
            {/* Modal Header */}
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
                      原价 ¥{selectedTier.originalPrice}
                    </span>
                  )}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeModal}
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-forest-deep/8 hover:text-ink"
                aria-label="关闭弹窗"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="overflow-y-auto p-6">
              {selectedTier.id === 'trial' ? (
                <div className="space-y-3.5">
                  <p className="text-[13.5px] leading-relaxed text-ink-muted">
                    请通过 <strong className="font-semibold text-forest-deep">Microsoft Store（微软应用商店）</strong>唯一官方渠道免费下载安装（微软官方数字签名、自动增量更新，安装即享 7 天全功能免费试用）：
                  </p>
                  <a
                    href={SITE_CONFIG.downloads.microsoftStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-forest-deep px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-forest-primary"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>前往 Microsoft Store 官方下载</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                  </a>
                  <div className="rounded-xl border border-forest-deep/10 bg-surface p-4 text-xs leading-relaxed text-ink-muted">
                    想先看实操演示与排版技巧？欢迎关注{' '}
                    <a
                      href={SITE_CONFIG.socials.xiaohongshu.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-xhs-text underline underline-offset-2"
                    >
                      小红书 {SITE_CONFIG.socials.xiaohongshu.handle}
                    </a>{' '}
                    或{' '}
                    <a
                      href={SITE_CONFIG.socials.twitter.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-ink underline underline-offset-2"
                    >
                      Twitter / X
                    </a>
                    。
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Clear 3-Step Activation Flow */}
                  <ol className="grid grid-cols-3 gap-2 rounded-xl border border-forest-deep/10 bg-surface p-3 text-center text-xs">
                    <li className="rounded-lg bg-paper p-2">
                      <span className="font-mono font-bold text-forest-primary">01</span>
                      <div className="mt-0.5 font-medium text-ink">商店免费安装</div>
                    </li>
                    <li className="rounded-lg bg-paper p-2">
                      <span className="font-mono font-bold text-forest-primary">02</span>
                      <div className="mt-0.5 font-medium text-ink">右上角「授权与升级」</div>
                    </li>
                    <li className="rounded-lg bg-paper p-2">
                      <span className="font-mono font-bold text-forest-primary">03</span>
                      <div className="mt-0.5 font-medium text-ink">微软收银台开通</div>
                    </li>
                  </ol>

                  {SITE_CONFIG.checkoutChannels.map((ch) => (
                    <a
                      key={ch.id}
                      href={ch.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-xl border border-forest-deep/12 bg-surface p-4 transition-all hover:border-forest-primary/40 hover:shadow-sm"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-ink group-hover:text-forest-primary">
                            {ch.name}
                          </span>
                          <span className="rounded-full bg-sage-soft px-2.5 py-0.5 text-xs font-semibold text-forest-deep">
                            {ch.badge}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                          {ch.description}
                        </p>
                      </div>
                      <ExternalLink
                        className="h-4 w-4 shrink-0 text-ink-subtle group-hover:text-forest-primary"
                        aria-hidden="true"
                      />
                    </a>
                  ))}

                  {/* Clarified Support / Group Contact Option with Clipboard Fallback & Direct Mailto */}
                  <div className="space-y-2.5 rounded-xl border border-dashed border-forest-deep/20 bg-paper-warm/70 px-4 py-3 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-semibold text-forest-deep">
                          售前答疑 / 迁移协助 / 交流群：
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
                            <span>已复制</span>
                          </>
                        ) : copyStatus === 'error' ? (
                          <span className="text-xhs-text">请手动选中复制</span>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>复制微信号</span>
                          </>
                        )}
                      </button>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-forest-deep/10 pt-2.5">
                      <div>
                        <span className="font-semibold text-forest-deep">作者邮箱：</span>
                        <span className="ml-1 font-mono text-ink-muted">
                          {SITE_CONFIG.socials.email}
                        </span>
                      </div>
                      <a
                        href={SITE_CONFIG.getMailtoHref(
                          `【小瑞实用笔记】${selectedTier.name}咨询`,
                          `你好小瑞，我想咨询「${selectedTier.name}」相关问题：\n\n`
                        )}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-forest-primary px-3 py-1.5 font-semibold text-white shadow-xs transition-colors hover:bg-forest-deep"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>拉起邮箱发信</span>
                      </a>
                    </div>
                    <span className="sr-only" aria-live="polite">
                      {copyStatus === 'copied'
                        ? '微信号已复制到剪贴板'
                        : copyStatus === 'error'
                          ? '自动复制失败，请手动复制微信号'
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
