import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubmitted(true);
    setEmail('');
  };

  if (submitted) {
    return (
      <div className="animate-fade-soft mt-3 flex items-center gap-2 rounded-lg border border-forest-primary/20 bg-sage-soft px-3.5 py-2.5 text-xs font-medium text-forest-deep">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-forest-primary" />
        <span>已订阅！有重要新版本或限时优惠时我们会发邮件通知你。</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3 flex max-w-sm gap-2">
      <label htmlFor="newsletter-email" className="sr-only">
        邮箱地址
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        className="w-full rounded-lg border border-forest-deep/15 bg-white px-3 py-2 text-xs text-ink placeholder:text-ink-subtle focus:border-forest-primary focus:outline-none focus:ring-2 focus:ring-forest-primary/15"
      />
      <button
        type="submit"
        className="shrink-0 cursor-pointer rounded-lg bg-forest-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-forest-deep"
      >
        订阅更新
      </button>
    </form>
  );
}
