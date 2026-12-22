import React, { useState } from 'react';
import { Plus, Minus, ArrowUpRight, Mail } from 'lucide-react';
import { FAQ_ITEMS, SITE_CONFIG } from '../config/site';
import { XiaohongshuIcon, BilibiliIcon, WeiboIcon } from './SocialIcons';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left Sticky Column */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <h2 className="font-editorial text-balance text-3xl font-semibold text-forest-deep sm:text-4xl">
              常见问题
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-ink-muted">
              还有其他使用疑问、迁移咨询或购买建议？欢迎直接通过社交媒体找到作者。
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <a
                href={SITE_CONFIG.socials.xiaohongshu.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-10 w-fit items-center gap-2 text-[14px] font-semibold text-forest-primary transition-colors hover:text-xhs-text"
              >
                <XiaohongshuIcon className="h-4 w-4 text-xhs" />
                <span>在小红书私信咨询</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={SITE_CONFIG.socials.bilibili.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-10 w-fit items-center gap-2 text-[14px] font-semibold text-forest-primary transition-colors hover:text-bilibili-text"
              >
                <BilibiliIcon className="h-4 w-4 text-bilibili-text" />
                <span>在 B站 看实操演示</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={SITE_CONFIG.socials.weibo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-10 w-fit items-center gap-2 text-[14px] font-semibold text-forest-primary transition-colors hover:text-weibo-text"
              >
                <WeiboIcon className="h-4 w-4 text-weibo" />
                <span>在微博关注最新动态</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={SITE_CONFIG.getMailtoHref()}
                className="group inline-flex min-h-10 w-fit items-center gap-2 text-[14px] font-semibold text-forest-primary transition-colors hover:text-forest-deep"
              >
                <Mail className="h-4 w-4 text-forest-primary" aria-hidden="true" />
                <span>发邮件联系：{SITE_CONFIG.socials.email}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Right Accessible Accordion List */}
        <div className="lg:col-span-8">
          <div className="divide-y divide-forest-deep/12 border-t border-b border-forest-deep/12">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <div key={item.question} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 rounded-lg text-left"
                  >
                    <span className="text-[15.5px] font-semibold text-ink transition-colors hover:text-forest-primary">
                      {item.question}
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
                      className="animate-fade-soft mt-2.5 pr-8 text-[14px] leading-relaxed text-ink-muted"
                    >
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
