import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { XiaoruiLogo, XiaohongshuIcon, XTwitterIcon } from './SocialIcons';

const NAV_LINKS = [
  { id: 'demo', label: '实景演示', href: '#demo' },
  { id: 'features', label: '核心功能', href: '#features' },
  { id: 'capabilities', label: '能力全景', href: '#capabilities' },
  { id: 'offline', label: '加密同步', href: '#offline' },
  { id: 'pricing', label: '版本获取', href: '#pricing' },
  { id: 'faq', label: '常见问题', href: '#faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lightweight ScrollSpy for active navigation feedback
  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0.1, 0.35] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Close mobile drawer on Escape and restore focus to trigger button
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'border-b border-forest-deep/10 bg-paper/92 shadow-[0_2px_16px_-8px_rgba(16,49,39,0.12)] backdrop-blur-md'
          : 'border-b border-transparent bg-paper/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand */}
        <a
          href="#"
          className="group inline-flex shrink-0 items-center gap-2.5 rounded-lg py-1"
          aria-label={SITE_CONFIG.brandName}
        >
          <XiaoruiLogo className="h-7 w-7 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex items-baseline gap-2">
            <span className="text-[15px] font-semibold tracking-tight text-forest-deep">
              {SITE_CONFIG.brandName}
            </span>
            <span className="hidden rounded-full bg-forest-primary/10 px-2 py-0.5 text-xs font-medium text-forest-primary xl:inline-block">
              {SITE_CONFIG.version}
            </span>
          </div>
        </a>

        {/* Center Nav — expands at lg (1024px) to prevent 768px-1024px tablet crowding */}
        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="主导航">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-[14px] font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-forest-deep'
                    : 'text-ink-muted hover:text-forest-deep'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-forest-primary"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions & Social Links */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <a
            href={SITE_CONFIG.socials.xiaohongshu.url}
            target="_blank"
            rel="noopener noreferrer"
            title={`关注小红书 ${SITE_CONFIG.socials.xiaohongshu.handle}`}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-forest-deep/12 bg-surface/80 px-3 py-1.5 text-xs font-medium text-ink-muted transition-all hover:border-xhs/40 hover:bg-xhs/5 hover:text-xhs-text"
          >
            <XiaohongshuIcon className="h-3.5 w-3.5 text-xhs" />
            <span>小红书</span>
          </a>
          <a
            href={SITE_CONFIG.socials.twitter.url}
            target="_blank"
            rel="noopener noreferrer"
            title={`关注 Twitter / X ${SITE_CONFIG.socials.twitter.handle}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-forest-deep/12 bg-surface/80 text-ink-muted transition-all hover:border-forest-deep/30 hover:bg-surface hover:text-ink"
            aria-label="Twitter / X"
          >
            <XTwitterIcon className="h-3.5 w-3.5" />
          </a>
          <a
            href={SITE_CONFIG.downloads.microsoftStore}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-forest-deep px-4 py-2 text-[13px] font-semibold whitespace-nowrap text-white shadow-sm transition-all hover:bg-forest-primary active:scale-[0.98]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>微软商店下载</span>
          </a>
        </div>

        {/* Tablet/Mobile Quick CTA + Drawer Toggle (>= 40px touch target) */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={SITE_CONFIG.downloads.microsoftStore}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-10 items-center gap-1.5 rounded-lg bg-forest-deep px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-forest-primary sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>微软商店下载</span>
          </a>
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-forest-deep/12 bg-surface/80 text-forest-deep transition-colors hover:bg-surface"
            aria-label={mobileOpen ? '关闭导航菜单' : '打开导航菜单'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="animate-fade-soft border-t border-forest-deep/10 bg-paper px-5 pb-6 pt-4 shadow-lg lg:hidden"
        >
          <nav className="flex flex-col space-y-1" aria-label="移动端主导航">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-11 items-center rounded-lg px-3 py-2 text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-sage-soft text-forest-deep'
                      : 'text-ink hover:bg-forest-deep/5'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-forest-deep/10 pt-4">
            <a
              href={SITE_CONFIG.socials.xiaohongshu.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-xhs/25 bg-xhs/5 px-3.5 py-2 text-xs font-semibold text-xhs-text"
            >
              <XiaohongshuIcon className="h-4 w-4 text-xhs" />
              <span>小红书主页</span>
            </a>
            <a
              href={SITE_CONFIG.socials.twitter.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-forest-deep/15 bg-surface px-3.5 py-2 text-xs font-semibold text-ink"
            >
              <XTwitterIcon className="h-3.5 w-3.5" />
              <span>Twitter / X</span>
            </a>
            <a
              href={SITE_CONFIG.downloads.microsoftStore}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="ml-auto inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-forest-deep px-4 py-2 text-xs font-semibold text-white"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>免费试用 7 天</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
