import React, { useState } from 'react';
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
} from 'lucide-react';
import { PRICING_TIERS, SITE_CONFIG, type PricingTier } from '../config/site';
import { XiaohongshuIcon, XTwitterIcon } from './SocialIcons';

export default function PricingSection() {
  const [policyOpen, setPolicyOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<PricingTier | null>(null);
  const [copiedWechat, setCopiedWechat] = useState(false);

  const handleCopyWechat = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.socials.wechatId);
      setCopiedWechat(true);
      setTimeout(() => setCopiedWechat(false), 2200);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  return (
    <section id="pricing" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-editorial text-3xl font-semibold text-forest-deep sm:text-4xl">
            简单透明定价，先试 7 天再决定
          </h2>
          <p className="mt-3.5 text-[15px] leading-relaxed text-ink-muted">
            下载即可享受 <strong className="font-semibold text-forest-deep">7 天全功能免费试用</strong>。试用满意后，可选择超轻量的 <strong className="font-semibold text-forest-deep">¥28 / 年订阅</strong>，或趁早鸟期以 <strong className="font-semibold text-forest-deep">¥108 一次买断终身使用</strong>。
          </p>

          {/* Early-Bird Highlight Pill */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-gold/45 bg-gold/15 px-4 py-1.5 text-xs font-semibold text-forest-deep">
            <Sparkles className="h-3.5 w-3.5 text-forest-primary" />
            <span>限时早鸟优惠：终身买断价 ¥108（原价 ¥168）· 一次买断永久使用，无续费焦虑</span>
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
                    ? 'pro-card-shadow bg-forest-deep text-white lg:-my-3 lg:py-9'
                    : 'card-shadow border border-forest-deep/10 bg-white text-ink'
                }`}
              >
                <div>
                  {/* Top Row: Name + Optional Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`text-[15px] font-semibold ${
                        isHighlighted ? 'text-white/95' : 'text-ink'
                      }`}
                    >
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide ${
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
                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span
                      className={`font-editorial text-4xl font-semibold tracking-tight sm:text-[44px] ${
                        isHighlighted ? 'text-white' : 'text-forest-deep'
                      }`}
                    >
                      ¥{tier.price}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        isHighlighted ? 'text-white/70' : 'text-ink-subtle'
                      }`}
                    >
                      {tier.unit}
                    </span>
                    {tier.originalPrice && (
                      <span
                        className={`ml-1.5 text-sm line-through ${
                          isHighlighted ? 'text-white/45' : 'text-ink-subtle'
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
                      isHighlighted ? 'bg-white/12' : 'bg-forest-deep/8'
                    }`}
                  />

                  {/* Summary */}
                  <p
                    className={`text-[13.5px] leading-relaxed ${
                      isHighlighted ? 'text-white/85' : 'text-ink-muted'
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
                        />
                        <span
                          className={
                            isHighlighted ? 'text-white/85' : 'text-ink-muted'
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
                    onClick={() => setSelectedTier(tier)}
                    className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-[14px] font-semibold transition-all active:scale-[0.99] ${
                      isHighlighted
                        ? 'bg-white text-forest-deep shadow-sm hover:bg-[#F3F2EC]'
                        : 'bg-forest-deep text-white hover:bg-forest-primary'
                    }`}
                  >
                    {tier.id === 'trial' ? (
                      <Download className="h-4 w-4" />
                    ) : (
                      <ShoppingBag className="h-4 w-4" />
                    )}
                    <span>{tier.ctaText}</span>
                  </button>
                  {tier.id === 'trial' && (
                    <p className="mt-2.5 text-center text-[11px] text-ink-subtle">
                      Windows 10 / 11 (x64) 原生 · 支持标准安装与 U 盘便携
                    </p>
                  )}
                  {tier.id === 'lifetime' && (
                    <p className="mt-2.5 text-center text-[11px] text-white/65">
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
            className="flex w-full cursor-pointer items-center justify-between py-4 text-left text-[13.5px] font-semibold text-ink hover:text-forest-primary"
          >
            <span>7 天免费试用、早鸟终身买断与数据安全保障说明</span>
            {policyOpen ? (
              <Minus className="h-4 w-4 text-forest-primary" />
            ) : (
              <Plus className="h-4 w-4 text-ink-subtle" />
            )}
          </button>
          {policyOpen && (
            <div className="animate-fade-soft grid grid-cols-1 gap-4 pb-5 text-[13px] leading-relaxed text-ink-muted sm:grid-cols-3">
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

      {/* Interactive Purchase / Download Modal */}
      {selectedTier && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedTier(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedTier.id === 'trial' ? '免费下载试用' : '选择购买渠道'}
        >
          <div
            className="animate-fade-soft relative w-full max-w-lg overflow-hidden rounded-2xl border border-forest-deep/12 bg-paper shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-forest-deep/10 bg-white px-6 py-5">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-sage-soft px-2.5 py-0.5 text-[11px] font-semibold text-forest-primary">
                  <Sparkles className="h-3 w-3" />
                  {selectedTier.modalTag}
                </span>
                <h3 className="font-editorial mt-1.5 text-2xl font-semibold text-forest-deep">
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
                type="button"
                onClick={() => setSelectedTier(null)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-ink-muted hover:bg-forest-deep/8 hover:text-ink"
                aria-label="关闭弹窗"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {selectedTier.id === 'trial' ? (
                <div className="space-y-3">
                  <p className="text-[13.5px] leading-relaxed text-ink-muted">
                    推荐通过 <strong className="font-semibold text-forest-deep">Microsoft Store（微软应用商店）</strong>一键安装（微软官方数字签名、自动更新，安装即享 7 天全功能免费试用）：
                  </p>
                  <a
                    href={SITE_CONFIG.downloads.microsoftStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest-deep px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-forest-primary"
                  >
                    <Download className="h-4 w-4" />
                    <span>前往 Microsoft Store 官方下载（推荐）</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                  </a>
                  <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                    <a
                      href={SITE_CONFIG.downloads.windows}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-xl border border-forest-deep/15 bg-white px-4 py-2.5 text-xs font-semibold text-forest-deep transition-colors hover:bg-sage-soft"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>GitHub 独立版 (.exe)</span>
                    </a>
                    <a
                      href={SITE_CONFIG.downloads.portableGuide}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-xl border border-forest-deep/15 bg-white px-4 py-2.5 text-xs font-semibold text-forest-deep transition-colors hover:bg-sage-soft"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>U 盘便携模式说明</span>
                    </a>
                  </div>
                  <div className="mt-4 rounded-xl border border-forest-deep/10 bg-white p-4 text-xs text-ink-muted">
                    想先看实操视频与排版模板？欢迎前往{' '}
                    <a
                      href={SITE_CONFIG.socials.xiaohongshu.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-xhs underline underline-offset-2"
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
                    </a>{' '}
                    查看最新演示。
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-[13.5px] leading-relaxed text-ink-muted">
                    选择你最方便的购买渠道，支付完成后立即获得激活码：
                  </p>
                  {SITE_CONFIG.checkoutChannels.map((ch) => (
                    <a
                      key={ch.id}
                      href={ch.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-xl border border-forest-deep/12 bg-white p-4 transition-all hover:border-forest-primary/40 hover:shadow-sm"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          {ch.accent === 'red' && (
                            <XiaohongshuIcon className="h-4 w-4 shrink-0 text-xhs" />
                          )}
                          {ch.accent === 'slate' && (
                            <XTwitterIcon className="h-3.5 w-3.5 shrink-0 text-ink" />
                          )}
                          <span className="text-sm font-semibold text-ink group-hover:text-forest-primary">
                            {ch.name}
                          </span>
                          <span className="rounded-full bg-sage-soft px-2 py-0.5 text-[10px] font-semibold text-forest-deep">
                            {ch.badge}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-ink-muted">{ch.description}</p>
                      </div>
                      <ExternalLink className="h-4 w-4 shrink-0 text-ink-subtle group-hover:text-forest-primary" />
                    </a>
                  ))}

                  {/* Direct WeChat Contact Option */}
                  <div className="flex items-center justify-between rounded-xl border border-dashed border-forest-deep/20 bg-paper-warm/70 px-4 py-3 text-xs">
                    <div>
                      <span className="font-semibold text-forest-deep">
                        售前咨询 / 团队采购 / 微信直购：
                      </span>
                      <span className="ml-1 font-mono text-ink-muted">
                        {SITE_CONFIG.socials.wechatId}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyWechat}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 font-semibold text-forest-deep shadow-xs transition-colors hover:bg-sage-soft"
                    >
                      {copiedWechat ? (
                        <>
                          <CheckCheck className="h-3.5 w-3.5 text-forest-primary" />
                          <span>已复制</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>复制微信号</span>
                        </>
                      )}
                    </button>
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
