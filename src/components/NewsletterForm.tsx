import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { XiaohongshuIcon, GitHubIcon } from './SocialIcons';

export default function NewsletterForm() {
  const endpoint = SITE_CONFIG.newsletterEndpoint.trim();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  // When no email backend endpoint is configured, surface real update channels instead of silently dropping emails
  if (!endpoint) {
    return (
      <div className="mt-3 flex flex-wrap gap-2">
        <a
          href={SITE_CONFIG.downloads.releases}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-forest-primary px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-forest-deep"
        >
          <GitHubIcon className="h-3.5 w-3.5" />
          <span>订阅 GitHub Releases</span>
          <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
        </a>
        <a
          href={SITE_CONFIG.socials.xiaohongshu.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-forest-deep/15 bg-surface px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-xhs/40 hover:text-xhs-text"
        >
          <XiaohongshuIcon className="h-3.5 w-3.5 text-xhs" />
          <span>关注小红书更新</span>
        </a>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setErrorMsg('请输入有效的电子邮箱地址。');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ email: trimmed }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
      setErrorMsg('提交失败，请稍后重试或直接通过 GitHub Releases 关注更新。');
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="animate-fade-soft mt-3 flex items-center gap-2 rounded-lg border border-forest-primary/20 bg-sage-soft px-3.5 py-2.5 text-xs font-medium text-forest-deep"
      >
        <CheckCircle2 className="h-4 w-4 shrink-0 text-forest-primary" aria-hidden="true" />
        <span>已订阅！有重要新版本或限时优惠时我们会发邮件通知你。</span>
      </div>
    );
  }

  return (
    <div className="mt-3 max-w-sm">
      <form onSubmit={handleSubmit} className="flex gap-2" noValidate>
        <label htmlFor="newsletter-email" className="sr-only">
          邮箱地址
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === 'error') setStatus('idle');
          }}
          placeholder="you@example.com"
          aria-invalid={status === 'error'}
          aria-describedby={status === 'error' ? 'newsletter-error' : undefined}
          className="min-h-10 w-full rounded-lg border border-forest-deep/15 bg-surface px-3 py-2 text-xs text-ink placeholder:text-ink-subtle focus:border-forest-primary"
        />
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="min-h-10 shrink-0 cursor-pointer rounded-lg bg-forest-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-forest-deep disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'submitting' ? '提交中...' : '订阅更新'}
        </button>
      </form>
      {status === 'error' && errorMsg && (
        <p
          id="newsletter-error"
          role="alert"
          aria-live="polite"
          className="mt-2 flex items-center gap-1.5 text-xs font-medium text-xhs-text"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </p>
      )}
    </div>
  );
}
