import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { XiaoruiLogo, XiaohongshuIcon, XTwitterIcon } from './SocialIcons';

const NAV_LINKS = [
  { label: '实景演示', href: '#demo' },
  { label: '核心功能', href: '#features' },
  { label: '能力全景', href: '#capabilities' },
  { label: '加密同步', href: '#offline' },
  { label: '版本获取', href: '#pricing' },
  { label: '常见问题', href: '#faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-paper/90 backdrop-blur-md border-b border-forest-deep/10 shadow-[0_2px_16px_-8px_rgba(16,49,39,0.12)]'
          : 'bg-paper/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Brand */}
        <a
          href="#"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label={SITE_CONFIG.brandName}
        >
          <XiaoruiLogo className="h-7 w-7 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex items-baseline gap-2">
            <span className="text-[15px] font-semibold tracking-tight text-forest-deep">
              {SITE_CONFIG.brandName}
            </span>
            <span className="hidden rounded-full bg-forest-primary/10 px-2 py-0.5 text-[11px] font-medium text-forest-primary lg:inline-block">
              {SITE_CONFIG.version}
            </span>
          </div>
        </a>

        {/* Center Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="主导航">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium text-ink-muted transition-colors hover:text-forest-deep"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions & Social Links */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={SITE_CONFIG.socials.xiaohongshu.url}
            target="_blank"
            rel="noopener noreferrer"
            title={`关注小红书 ${SITE_CONFIG.socials.xiaohongshu.handle}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-forest-deep/10 bg-white/70 px-2.5 py-1.5 text-xs font-medium text-ink-muted transition-all hover:border-xhs/35 hover:bg-xhs/5 hover:text-xhs"
          >
            <XiaohongshuIcon className="h-3.5 w-3.5 text-xhs" />
            <span>小红书</span>
          </a>
          <a
            href={SITE_CONFIG.socials.twitter.url}
            target="_blank"
            rel="noopener noreferrer"
            title={`关注 Twitter / X ${SITE_CONFIG.socials.twitter.handle}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-forest-deep/10 bg-white/70 text-ink-muted transition-all hover:border-forest-deep/30 hover:bg-white hover:text-ink"
            aria-label="Twitter / X"
          >
            <XTwitterIcon className="h-3.5 w-3.5" />
          </a>
          <a
            href={SITE_CONFIG.downloads.microsoftStore}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-forest-deep px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition-all hover:bg-forest-primary active:scale-[0.98]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Microsoft Store 下载</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-forest-deep/10 bg-white/70 text-forest-deep md:hidden"
          aria-label="切换菜单"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-forest-deep/10 bg-paper px-5 pb-6 pt-4 md:hidden">
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-[15px] font-medium text-ink hover:bg-forest-deep/5"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-forest-deep/10 pt-4">
            <a
              href={SITE_CONFIG.socials.xiaohongshu.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-xhs/25 bg-xhs/5 px-3 py-2 text-xs font-semibold text-xhs"
            >
              <XiaohongshuIcon className="h-4 w-4" />
              <span>小红书主页</span>
            </a>
            <a
              href={SITE_CONFIG.socials.twitter.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-forest-deep/15 bg-white px-3 py-2 text-xs font-semibold text-ink"
            >
              <XTwitterIcon className="h-3.5 w-3.5" />
              <span>Twitter / X</span>
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileOpen(false)}
              className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-forest-deep px-4 py-2 text-xs font-semibold text-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span>下载 / 购买</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
