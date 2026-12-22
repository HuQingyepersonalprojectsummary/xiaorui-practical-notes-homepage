import React from 'react';

interface IconProps {
  className?: string;
}

export function XiaoruiLogo({ className = 'w-7 h-7' }: IconProps) {
  return (
    <img
      src="/app-icon.png"
      alt=""
      width={256}
      height={256}
      decoding="async"
      className={`object-contain select-none ${className}`}
      aria-hidden="true"
    />
  );
}

/** 小红书 (Xiaohongshu) 标识图标 */
export function XiaohongshuIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="currentColor" />
      <path
        d="M6.4 8.7h2.1v6.6H6.4V8.7Zm3.3 0h4.7v1.7h-1.5v3.2h1.6v1.7H9.6v-1.7h1.5v-3.2H9.7V8.7Zm5.7 0h2.1v2.5h1.1v1.6h-1.1v2.5h-2.1V8.7Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/** Twitter / X 标识图标 */
export function XTwitterIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

/** GitHub 标识图标 */
export function GitHubIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  );
}

/** 微博 (Weibo) 标识图标 */
export function WeiboIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M9.6 19.6c-4.3 0-7.6-2.1-7.6-5.2 0-1.9 1.1-4.1 3-6 2.5-2.5 5.4-3.6 6.6-2.4.5.5.6 1.3.3 2.3 1.4-.6 2.8-.6 3.5.1.6.6.6 1.6.1 2.7 1.3.7 2.1 1.8 2.1 3.1 0 3.1-3.5 5.4-8 5.4Z"
        fill="currentColor"
      />
      <ellipse cx="9.4" cy="14.9" rx="3.7" ry="2.6" fill="#FFFFFF" />
      <circle cx="8.8" cy="15.1" r="1.45" fill="currentColor" />
      <circle cx="8.3" cy="14.6" r="0.45" fill="#FFFFFF" />
      <path
        d="M15.8 5.4a5.2 5.2 0 0 1 4.5 4.5M15.5 8.1a2.6 2.6 0 0 1 2.2 2.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** B站标识图标 */
export function BilibiliIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 4.5 10.5 7M16 4.5 13.5 7" />
      <rect x="3" y="7" width="18" height="12.5" rx="3.5" />
      <path d="M8.5 12v2.2M15.5 12v2.2" />
    </svg>
  );
}
