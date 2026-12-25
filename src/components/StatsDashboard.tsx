import React, { useState, useEffect, useCallback } from 'react';
import {
  Lock,
  RefreshCw,
  LogOut,
  Users,
  Calendar,
  CalendarRange,
  Globe,
  FileText,
  ShieldCheck,
  AlertCircle,
  Database,
} from 'lucide-react';
import type { AnalyticsSnapshot, TimeBucketStat } from '../lib/analytics-store';
import { XiaoruiLogo } from './SocialIcons';

type PeriodTab = 'daily' | 'monthly' | 'yearly';
type MetricMode = 'uv' | 'pv';

interface ApiState {
  authenticated?: boolean;
  needsPasscodeSetup?: boolean;
  isLocalDefault?: boolean;
  error?: string;
  data?: AnalyticsSnapshot;
}

export default function StatsDashboard() {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [needsPasscodeSetup, setNeedsPasscodeSetup] = useState(false);
  const [isLocalDefault, setIsLocalDefault] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [snapshot, setSnapshot] = useState<AnalyticsSnapshot | null>(null);

  const [period, setPeriod] = useState<PeriodTab>('daily');
  const [metric, setMetric] = useState<MetricMode>('uv');
  const [refreshing, setRefreshing] = useState(false);

  const fetchStats = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      const res = await fetch('/api/stats', {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
      });
      const json = (await res.json()) as ApiState;

      setIsLocalDefault(Boolean(json.isLocalDefault));
      if (json.needsPasscodeSetup) {
        setNeedsPasscodeSetup(true);
        setAuthenticated(false);
      } else if (res.ok && json.authenticated && json.data) {
        setNeedsPasscodeSetup(false);
        setAuthenticated(true);
        setSnapshot(json.data);
        setErrorMsg('');
      } else {
        setAuthenticated(false);
      }
    } catch {
      setErrorMsg('无法连接到统计接口，请检查网络或服务状态。');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void fetchStats(false);
  }, [fetchStats]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcode.trim()) {
      setErrorMsg('请输入管理访问口令。');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/stats', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcode.trim() }),
      });
      const json = (await res.json()) as ApiState;
      if (json.needsPasscodeSetup) {
        setNeedsPasscodeSetup(true);
        return;
      }
      if (!res.ok || !json.authenticated || !json.data) {
        setErrorMsg(json.error || '访问口令不正确。');
        return;
      }
      setAuthenticated(true);
      setSnapshot(json.data);
      setPasscode('');
    } catch {
      setErrorMsg('验证请求失败，请稍后重试。');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/stats', {
        method: 'DELETE',
        credentials: 'same-origin',
      });
    } finally {
      setAuthenticated(false);
      setSnapshot(null);
      setPasscode('');
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-5">
        <div className="flex items-center gap-2.5 rounded-xl border border-forest-deep/10 bg-surface px-5 py-3.5 text-sm font-medium text-ink-muted shadow-xs">
          <RefreshCw className="h-4 w-4 animate-spin text-forest-primary" aria-hidden="true" />
          <span>正在加载统计面板...</span>
        </div>
      </div>
    );
  }

  // Production setup notice when STATS_ACCESS_KEY is missing on Vercel
  if (needsPasscodeSetup) {
    return (
      <div className="mx-auto flex min-h-[80vh] max-w-xl items-center justify-center px-5 py-12">
        <div className="card-shadow w-full rounded-2xl border border-forest-deep/12 bg-surface p-7 sm:p-8">
          <div className="flex items-center gap-3">
            <XiaoruiLogo className="h-9 w-9" />
            <div>
              <h1 className="font-editorial text-xl font-semibold text-forest-deep">
                站点访问统计 · 初始化配置
              </h1>
              <p className="text-xs text-ink-subtle">仅站长私密访问 · 不对外公开</p>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-gold/45 bg-gold/12 p-4 text-xs leading-relaxed text-forest-deep">
            为防止他人猜测路径查看你的流量数据，生产环境必须先在 Vercel 配置访问口令与免费持久化存储：
          </div>

          <ol className="mt-5 space-y-3 text-[13.5px] leading-relaxed text-ink-muted">
            <li className="rounded-xl bg-paper p-3.5">
              <strong className="text-forest-deep">1. 设置私密访问口令：</strong>
              打开 Vercel 项目 → <code className="font-mono text-xs">Settings → Environment Variables</code>，添加{' '}
              <code className="rounded bg-sage-soft px-1.5 py-0.5 font-mono text-xs text-forest-deep">
                STATS_ACCESS_KEY
              </code>{' '}
              （设为只有你自己知道的密码）。
            </li>
            <li className="rounded-xl bg-paper p-3.5">
              <strong className="text-forest-deep">2. 绑定免费 Redis 持久化存储：</strong>
              在 Vercel 项目 → <code className="font-mono text-xs">Storage → Create Database → Upstash Redis</code>（免费额度足够个人官网使用），一键关联后会自动注入{' '}
              <code className="font-mono text-xs">UPSTASH_REDIS_REST_URL</code> 与{' '}
              <code className="font-mono text-xs">UPSTASH_REDIS_REST_TOKEN</code>。
            </li>
            <li className="rounded-xl bg-paper p-3.5">
              <strong className="text-forest-deep">3. 重新部署（Redeploy）：</strong>
              保存环境变量后触发一次 Redeploy，刷新本页输入口令即可查看每日/每月/每年统计与大致地域分布。
            </li>
          </ol>
        </div>
      </div>
    );
  }

  // Passcode Lock Screen
  if (!authenticated || !snapshot) {
    return (
      <div className="mx-auto flex min-h-[80vh] max-w-md items-center justify-center px-5 py-12">
        <div className="card-shadow w-full rounded-2xl border border-forest-deep/12 bg-surface p-7 sm:p-8">
          <div className="flex items-center gap-3">
            <XiaoruiLogo className="h-9 w-9" />
            <div>
              <h1 className="font-editorial text-xl font-semibold text-forest-deep">
                站长流量统计
              </h1>
              <p className="text-xs text-ink-subtle">私密页面 · 仅授权站长可查看</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="stats-passcode"
                className="block text-xs font-semibold text-forest-deep"
              >
                管理访问口令
              </label>
              <div className="relative mt-1.5">
                <Lock
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
                  aria-hidden="true"
                />
                <input
                  id="stats-passcode"
                  type="password"
                  autoComplete="current-password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="请输入 STATS_ACCESS_KEY"
                  className="min-h-11 w-full rounded-xl border border-forest-deep/15 bg-paper/60 pl-10 pr-3.5 text-sm text-ink placeholder:text-ink-subtle focus:border-forest-primary focus:bg-surface"
                />
              </div>
            </div>

            {isLocalDefault && (
              <p className="rounded-lg bg-sage-soft px-3 py-2 text-xs text-forest-deep">
                本地开发模式：默认测试口令为 <code className="font-mono font-semibold">xiaorui-dev</code>
              </p>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-lg border border-xhs/25 bg-xhs/5 px-3 py-2 text-xs font-medium text-xhs-text"
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-forest-deep px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-forest-primary disabled:opacity-60"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>{submitting ? '验证中...' : '解锁查看统计'}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Authenticated Dashboard
  const activeSeries: TimeBucketStat[] =
    period === 'daily'
      ? snapshot.daily
      : period === 'monthly'
        ? snapshot.monthly
        : snapshot.yearly;

  const maxVal = Math.max(
    1,
    ...activeSeries.map((row) => (metric === 'uv' ? row.uv : row.pv))
  );

  const recentTableRows = [...activeSeries].reverse();
  const formattedTime = new Date(snapshot.generatedAt).toLocaleString('zh-CN', {
    hour12: false,
  });

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
      {/* Header Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-forest-deep/10 pb-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <XiaoruiLogo className="h-9 w-9" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-editorial text-2xl font-semibold text-forest-deep">
                小瑞实用笔记 · 站长流量统计
              </h1>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  snapshot.storageMode === 'redis'
                    ? 'bg-sage-soft text-forest-primary'
                    : snapshot.storageMode === 'local-dev'
                      ? 'bg-gold/20 text-forest-deep'
                      : 'bg-xhs/10 text-xhs-text'
                }`}
              >
                <Database className="h-3 w-3" aria-hidden="true" />
                {snapshot.storageMode === 'redis'
                  ? 'Redis 持久化已连接'
                  : snapshot.storageMode === 'local-dev'
                    ? '本地开发文件存储'
                    : '未绑定 Redis'}
              </span>
            </div>
            <p className="mt-1 text-xs text-ink-subtle">
              统计时区：{snapshot.timezone} · 更新于 {formattedTime} · 本页不对外暴露且禁止搜索引擎收录
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => void fetchStats(true)}
            disabled={refreshing}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-forest-deep/12 bg-surface px-3.5 py-2 text-xs font-semibold text-forest-deep transition-colors hover:bg-sage-soft disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>刷新数据</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-forest-deep/12 bg-surface px-3.5 py-2 text-xs font-semibold text-ink-muted transition-colors hover:border-xhs/35 hover:text-xhs-text"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>锁定退出</span>
          </button>
        </div>
      </div>

      {/* Unconfigured Redis Warning Banner on Vercel */}
      {snapshot.storageMode === 'unconfigured' && (
        <div className="mt-6 rounded-2xl border border-gold/50 bg-gold/12 p-5 text-xs leading-relaxed text-forest-deep">
          <strong className="block text-sm font-semibold">
            当前尚未绑定 Redis 持久化存储，线上访问数据暂未落盘
          </strong>
          <p className="mt-1.5 text-ink-muted">
            请在 Vercel 项目控制台进入{' '}
            <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-forest-deep">
              Storage → Create Database → Upstash Redis
            </code>{' '}
            免费创建并关联到本项目，随后重新部署（Redeploy）即可自动记录真实的每日、每月、每年访问人数与大致地域分布。
          </p>
        </div>
      )}

      {/* Top 3 KPI Summary Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="card-shadow rounded-2xl border border-forest-deep/10 bg-surface p-6">
          <div className="flex items-center justify-between text-xs font-semibold text-ink-subtle">
            <span>今日访问人数（UV）</span>
            <Users className="h-4 w-4 text-forest-primary" aria-hidden="true" />
          </div>
          <div className="font-editorial mt-3 text-4xl font-semibold text-forest-deep">
            {snapshot.summary.todayUv.toLocaleString()}
          </div>
          <p className="mt-2 text-xs text-ink-muted">
            今日页面浏览量（PV）：<strong className="text-ink">{snapshot.summary.todayPv.toLocaleString()}</strong>
          </p>
        </div>

        <div className="card-shadow rounded-2xl border border-forest-deep/10 bg-surface p-6">
          <div className="flex items-center justify-between text-xs font-semibold text-ink-subtle">
            <span>本月访问人数（UV）</span>
            <Calendar className="h-4 w-4 text-forest-primary" aria-hidden="true" />
          </div>
          <div className="font-editorial mt-3 text-4xl font-semibold text-forest-deep">
            {snapshot.summary.monthUv.toLocaleString()}
          </div>
          <p className="mt-2 text-xs text-ink-muted">
            本月页面浏览量（PV）：<strong className="text-ink">{snapshot.summary.monthPv.toLocaleString()}</strong>
          </p>
        </div>

        <div className="pro-card-shadow dark-surface rounded-2xl bg-forest-deep p-6 text-white">
          <div className="flex items-center justify-between text-xs font-semibold text-forest-ink">
            <span>今年访问人数（UV）</span>
            <CalendarRange className="h-4 w-4 text-mint" aria-hidden="true" />
          </div>
          <div className="font-editorial mt-3 text-4xl font-semibold text-white">
            {snapshot.summary.yearUv.toLocaleString()}
          </div>
          <p className="mt-2 text-xs text-forest-ink-muted">
            今年浏览量：<strong className="text-white">{snapshot.summary.yearPv.toLocaleString()}</strong>
            {' · '}累计 PV：<strong className="text-mint">{snapshot.summary.totalPv.toLocaleString()}</strong>
          </p>
        </div>
      </div>

      {/* Period Trend Chart (Daily / Monthly / Yearly) */}
      <section className="card-shadow mt-6 rounded-2xl border border-forest-deep/10 bg-surface p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-forest-deep">
              访问趋势（按天 / 按月 / 按年）
            </h2>
            <p className="mt-0.5 text-xs text-ink-subtle">
              按北京时间（UTC+8）自然日/月/年自动去重统计
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl border border-forest-deep/10 bg-paper p-1 text-xs">
              {(
                [
                  ['daily', '按天 (30天)'],
                  ['monthly', '按月 (12月)'],
                  ['yearly', '按年 (5年)'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPeriod(key)}
                  className={`min-h-8 cursor-pointer rounded-lg px-3 py-1 font-semibold transition-colors ${
                    period === key
                      ? 'bg-forest-deep text-white shadow-2xs'
                      : 'text-ink-muted hover:text-forest-deep'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="inline-flex rounded-xl border border-forest-deep/10 bg-paper p-1 text-xs">
              <button
                type="button"
                onClick={() => setMetric('uv')}
                className={`min-h-8 cursor-pointer rounded-lg px-2.5 py-1 font-semibold transition-colors ${
                  metric === 'uv'
                    ? 'bg-surface text-forest-deep shadow-2xs'
                    : 'text-ink-muted hover:text-forest-deep'
                }`}
              >
                访问人数 UV
              </button>
              <button
                type="button"
                onClick={() => setMetric('pv')}
                className={`min-h-8 cursor-pointer rounded-lg px-2.5 py-1 font-semibold transition-colors ${
                  metric === 'pv'
                    ? 'bg-surface text-forest-deep shadow-2xs'
                    : 'text-ink-muted hover:text-forest-deep'
                }`}
              >
                浏览次数 PV
              </button>
            </div>
          </div>
        </div>

        {/* Clean Responsive Bar Chart */}
        <div className="mt-6 overflow-x-auto pb-2">
          <div className="flex h-52 min-w-[520px] items-end gap-1.5 border-b border-forest-deep/10 px-1 pt-4">
            {activeSeries.map((item) => {
              const value = metric === 'uv' ? item.uv : item.pv;
              const pct = value === 0 ? 0 : Math.max(6, Math.round((value / maxVal) * 100));
              return (
                <div
                  key={item.key}
                  className="group relative flex h-full flex-1 flex-col items-center justify-end"
                  title={`${item.key} · 访问人数 ${item.uv} / 浏览量 ${item.pv}`}
                >
                  <span className="mb-1 text-[10px] font-semibold text-forest-deep opacity-0 transition-opacity group-hover:opacity-100">
                    {value}
                  </span>
                  <div className="flex w-full flex-1 items-end justify-center">
                    <div
                      style={{ height: `${pct}%` }}
                      className={`w-full max-w-9 rounded-t-md transition-all ${
                        value > 0
                          ? 'bg-forest-primary/85 group-hover:bg-forest-deep'
                          : 'h-[2px] bg-forest-deep/10'
                      }`}
                    />
                  </div>
                  <span className="mt-2 truncate text-[10px] text-ink-subtle">
                    {period === 'daily' ? item.label.replace(/^0/, '') : item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Compact Detail Table */}
        <div className="mt-5 max-h-60 overflow-y-auto rounded-xl border border-forest-deep/8">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 bg-paper text-ink-subtle">
              <tr>
                <th className="px-4 py-2.5 font-semibold">时间周期</th>
                <th className="px-4 py-2.5 text-right font-semibold">访问人数 (UV)</th>
                <th className="px-4 py-2.5 text-right font-semibold">浏览次数 (PV)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest-deep/6 bg-surface">
              {recentTableRows.map((row) => (
                <tr key={row.key} className="hover:bg-paper/60">
                  <td className="px-4 py-2 font-mono text-ink">{row.key}</td>
                  <td className="px-4 py-2 text-right font-semibold text-forest-deep">
                    {row.uv.toLocaleString()}
                  </td>
                  <td className="px-4 py-2 text-right text-ink-muted">
                    {row.pv.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bottom 2-Column Breakdown: Coarse Regions & Language Pages */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Coarse IP Region Distribution (Country / Province ONLY) */}
        <section className="card-shadow rounded-2xl border border-forest-deep/10 bg-surface p-6 lg:col-span-7">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-base font-semibold text-forest-deep">
                <Globe className="h-4 w-4 text-forest-primary" aria-hidden="true" />
                <span>访客大致地域分布（仅国家 / 省份级）</span>
              </h2>
              <p className="mt-1 text-xs text-ink-subtle">
                由 Vercel 边缘节点自动识别大区，不记录也不展示具体 IP、区县或街道位置。
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-xl bg-sage-soft/75 px-3.5 py-2.5 text-xs text-forest-deep">
            <ShieldCheck className="h-4 w-4 shrink-0 text-forest-primary" aria-hidden="true" />
            <span>隐私克制原则：IP 仅在内存中单向哈希去重，绝不落盘或暴露访客明细。</span>
          </div>

          {snapshot.regions.length === 0 ? (
            <p className="mt-6 rounded-xl bg-paper px-4 py-8 text-center text-xs text-ink-subtle">
              暂无地域访问记录（访问公开首页后会自动累计国家/省份分布）
            </p>
          ) : (
            <ul className="mt-5 space-y-3">
              {snapshot.regions.map((item) => (
                <li key={item.region} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-ink">{item.region}</span>
                    <span className="font-mono text-ink-muted">
                      {item.count.toLocaleString()} 次 ({item.share}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-paper-warm">
                    <div
                      style={{ width: `${Math.max(4, item.share)}%` }}
                      className="h-full rounded-full bg-forest-primary/85"
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Language / Page Breakdown */}
        <section className="card-shadow rounded-2xl border border-forest-deep/10 bg-surface p-6 lg:col-span-5">
          <h2 className="flex items-center gap-2 text-base font-semibold text-forest-deep">
            <FileText className="h-4 w-4 text-forest-primary" aria-hidden="true" />
            <span>语言与页面访问分布</span>
          </h2>
          <p className="mt-1 text-xs text-ink-subtle">
            了解中文、英文、日文三语主页与隐私页的访问占比
          </p>

          {snapshot.pages.length === 0 ? (
            <p className="mt-6 rounded-xl bg-paper px-4 py-8 text-center text-xs text-ink-subtle">
              暂无页面访问记录
            </p>
          ) : (
            <ul className="mt-5 divide-y divide-forest-deep/8">
              {snapshot.pages.map((p) => (
                <li
                  key={p.path}
                  className="flex items-center justify-between gap-3 py-3 text-xs"
                >
                  <div>
                    <div className="font-semibold text-ink">{p.label}</div>
                    <div className="font-mono text-[11px] text-ink-subtle">{p.path}</div>
                  </div>
                  <span className="rounded-full bg-sage-soft px-3 py-1 font-mono font-semibold text-forest-deep">
                    {p.count.toLocaleString()} 次
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
