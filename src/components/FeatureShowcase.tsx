import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import type { OptimizedImageAsset } from './HeroShowcase';

interface FeatureTab {
  id: string;
  title: string;
  description: string;
  image: string;
  badge: string;
  spotlight: string;
  imageTransform: string;
}

const FEATURE_TABS: FeatureTab[] = [
  {
    id: 'notebooks',
    title: '多级笔记本、双引擎大纲与右侧设定对照',
    description:
      '左侧清晰管理多级笔记本与标签，支持列表级整本总字数统计；右侧抽屉一屏聚合 Markdown 与富文本大纲目录、设定集/大纲双篇对照（边看边微调）、反向链接与加密附件，配合力导向知识图谱秒速串联灵感。',
    image: '/images/showcase-outline.png',
    badge: '大纲 · 设定对照 · 反链 · 知识图谱',
    spotlight: '右侧大纲 / 对照 / 反向链接面板展开',
    imageTransform: 'scale-[1.06] origin-right',
  },
  {
    id: 'editor',
    title: '富文本 + Markdown 双引擎，F11 禅意专注写作',
    description:
      '同一套软件混写富文本（单按钮取色、表格、行排序/去重）与 Markdown（行内预览 / 分屏 / 阅读三态、YAML 属性、KaTeX 公式、Mermaid 图表与 150+ 离线 Emoji）。按 F11 一键隐藏全部栏位并开启打字机居中滚动。',
    image: '/images/showcase-split.png',
    badge: '双内核编辑器 · F11 禅意模式 · 打字机居中',
    spotlight: '行内预览 / 分屏 / 阅读三态宽屏视图',
    imageTransform: 'scale-100 origin-center',
  },
  {
    id: 'vim-theme',
    title: '双内核深度 Vim、固定视觉行号与 16 套护眼主题',
    description:
      '富文本与 Markdown 均内置完整 Vim 模式（支持 V 键蓝底选段直通 Windows 剪贴板、:行号置顶直达、中文输入法友好）与不跳变的固定视觉行号；搭配浅色 8 套 + 深色 8 套护眼背景、5 种纸张纹理与行距/字间距精细调节。',
    image: '/images/showcase-clean.png',
    badge: '双内核 Vim · 固定视觉行号 · 16 套护眼主题',
    spotlight: '极简纯白主题 + 底部 Vim NORMAL 状态栏',
    imageTransform: 'scale-[1.05] origin-bottom',
  },
  {
    id: 'diary-novel',
    title: '一键今日日记日历、每日码字目标与单篇历史快照',
    description:
      '顶部「今日日记」自动按「日记 / YYYY-MM」归档并附月度日历蓝点索引；底部实时显示每日码字目标进度；内置 5 分钟自动加密历史快照，弹窗即可预览旧稿并安全一键回滚（恢复前自动留存备份）。',
    image: '/images/showcase-outline.png',
    badge: '今日日记日历 · 每日码字目标 · 历史快照',
    spotlight: '左上角「今日日记」入口 + 笔记本总字数统计',
    imageTransform: 'scale-[1.12] origin-top-left',
  },
];

interface FeatureShowcaseProps {
  optimizedImages?: Record<string, OptimizedImageAsset>;
}

export default function FeatureShowcase({ optimizedImages = {} }: FeatureShowcaseProps) {
  const [activeId, setActiveId] = useState<string>(FEATURE_TABS[0].id);
  const activeFeature = FEATURE_TABS.find((f) => f.id === activeId) ?? FEATURE_TABS[0];
  const activeAsset = optimizedImages[activeFeature.image];
  const imgSrc = activeAsset?.src ?? activeFeature.image;
  const imgWidth = activeAsset?.width ?? 1691;
  const imgHeight = activeAsset?.height ?? 1389;

  return (
    <section id="features" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left: Editorial Copy + Accessible Interactive Accordion */}
        <div className="lg:col-span-5">
          <h2 className="font-editorial text-balance text-3xl font-semibold leading-[1.2] text-forest-deep sm:text-4xl">
            一本装下，
            <br />
            日记、笔记与长篇创作。
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
            告别在好几个编辑器之间来回切换。把灵感随记、技术博客、项目资料与小说手稿统一收纳，既轻量顺手，又足够专业。
          </p>

          <div className="mt-8 divide-y divide-forest-deep/12 border-t border-b border-forest-deep/12">
            {FEATURE_TABS.map((item) => {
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

        {/* Right: Soft Sage Rounded Backdrop + Real App Screenshot with Distinct Focal Framing */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sage-frame-start via-sage-frame-mid to-sage-frame-end p-5 sm:p-8">
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-surface/90 px-3 py-1 text-xs font-medium text-forest-deep shadow-xs backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-forest-primary" aria-hidden="true" />
                {activeFeature.badge}
              </span>
              <span className="hidden text-xs font-medium text-forest-deep/75 sm:inline">
                真实桌面端界面截图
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
                  当前聚焦：{activeFeature.spotlight}
                </span>
                <span className="hidden text-ink-subtle sm:inline">WinUI 3 实景</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
