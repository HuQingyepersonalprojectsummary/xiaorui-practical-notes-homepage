import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

export interface TimeBucketStat {
  key: string;
  label: string;
  uv: number;
  pv: number;
}

export interface RegionStat {
  region: string;
  count: number;
  share: number;
}

export interface PageStat {
  path: string;
  label: string;
  count: number;
}

export interface AnalyticsSnapshot {
  storageMode: 'redis' | 'local-dev' | 'unconfigured';
  timezone: string;
  generatedAt: string;
  summary: {
    todayUv: number;
    todayPv: number;
    monthUv: number;
    monthPv: number;
    yearUv: number;
    yearPv: number;
    totalPv: number;
  };
  daily: TimeBucketStat[];
  monthly: TimeBucketStat[];
  yearly: TimeBucketStat[];
  regions: RegionStat[];
  pages: PageStat[];
}

interface RedisConfig {
  url: string;
  token: string;
}

interface LocalDevData {
  totalPv: number;
  dailyPv: Record<string, number>;
  dailyUv: Record<string, string[]>;
  monthlyPv: Record<string, number>;
  monthlyUv: Record<string, string[]>;
  yearlyPv: Record<string, number>;
  yearlyUv: Record<string, string[]>;
  regions: Record<string, number>;
  pages: Record<string, number>;
}

const KEY_PREFIX = 'xr_notes_stats:v1';
const LOCAL_DEV_FILE = path.join(process.cwd(), '.astro', 'dev-analytics.json');

const PAGE_LABELS: Record<string, string> = {
  '/': '首页 · 简体中文',
  '/en/': 'Homepage · English',
  '/ja/': 'トップ · 日本語',
  '/privacy': '隐私政策页',
};

function getRedisConfig(): RedisConfig | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL ||
    process.env.KV_REST_API_URL ||
    '';
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.KV_REST_API_TOKEN ||
    '';
  if (url && token) {
    return { url: url.replace(/\/$/, ''), token };
  }
  return null;
}

export function getStorageMode(): 'redis' | 'local-dev' | 'unconfigured' {
  if (getRedisConfig()) return 'redis';
  if (!process.env.VERCEL) return 'local-dev';
  return 'unconfigured';
}

/** Returns current date parts in Asia/Shanghai (UTC+8) */
function getShanghaiDateParts(date = new Date()) {
  const utcMs = date.getTime() + date.getTimezoneOffset() * 60_000;
  const shanghai = new Date(utcMs + 8 * 3_600_000);
  const year = shanghai.getFullYear();
  const month = String(shanghai.getMonth() + 1).padStart(2, '0');
  const day = String(shanghai.getDate()).padStart(2, '0');
  return {
    year: String(year),
    monthKey: `${year}-${month}`,
    dayKey: `${year}-${month}-${day}`,
    shanghai,
  };
}

function getRecentDayKeys(count: number): { key: string; label: string }[] {
  const { shanghai } = getShanghaiDateParts();
  const list: { key: string; label: string }[] = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(shanghai);
    d.setDate(d.getDate() - i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    list.push({ key: `${y}-${m}-${day}`, label: `${m}/${day}` });
  }
  return list;
}

function getRecentMonthKeys(count: number): { key: string; label: string }[] {
  const { shanghai } = getShanghaiDateParts();
  const list: { key: string; label: string }[] = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(shanghai.getFullYear(), shanghai.getMonth() - i, 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    list.push({ key: `${y}-${m}`, label: `${y}-${m}` });
  }
  return list;
}

function getRecentYearKeys(count: number): { key: string; label: string }[] {
  const { shanghai } = getShanghaiDateParts();
  const currentYear = shanghai.getFullYear();
  const list: { key: string; label: string }[] = [];
  for (let i = count - 1; i >= 0; i--) {
    const y = String(currentYear - i);
    list.push({ key: y, label: `${y} 年` });
  }
  return list;
}

/**
 * Generates an irreversible salted visitor hash purely for UV deduplication.
 * Raw IP addresses are never persisted or exposed.
 */
export function buildVisitorFingerprint(
  ip: string,
  userAgent: string,
  periodScope: string
): string {
  const salt =
    process.env.STATS_HASH_SALT ||
    process.env.STATS_ACCESS_KEY ||
    'xr-practical-notes-local-salt';
  return crypto
    .createHash('sha256')
    .update(`${salt}|${periodScope}|${ip}|${userAgent.slice(0, 120)}`)
    .digest('hex')
    .slice(0, 16);
}

async function runRedisPipeline(
  cfg: RedisConfig,
  commands: (string | number)[][]
): Promise<unknown[]> {
  const res = await fetch(`${cfg.url}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commands),
  });
  if (!res.ok) {
    throw new Error(`Redis pipeline failed: HTTP ${res.status}`);
  }
  const data = (await res.json()) as Array<{ result?: unknown; error?: string }>;
  return data.map((item) => item.result);
}

async function readLocalDevData(): Promise<LocalDevData> {
  try {
    const raw = await fs.readFile(LOCAL_DEV_FILE, 'utf-8');
    return JSON.parse(raw) as LocalDevData;
  } catch {
    return {
      totalPv: 0,
      dailyPv: {},
      dailyUv: {},
      monthlyPv: {},
      monthlyUv: {},
      yearlyPv: {},
      yearlyUv: {},
      regions: {},
      pages: {},
    };
  }
}

async function writeLocalDevData(data: LocalDevData): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_DEV_FILE), { recursive: true });
  await fs.writeFile(LOCAL_DEV_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

export function normalizeTrackedPath(rawPath: string): string {
  const trimmed = (rawPath || '/').split('?')[0].split('#')[0];
  if (trimmed === '/en' || trimmed === '/en/') return '/en/';
  if (trimmed === '/ja' || trimmed === '/ja/') return '/ja/';
  if (trimmed === '/privacy' || trimmed === '/privacy/') return '/privacy';
  return '/';
}

export async function recordVisit(params: {
  path: string;
  coarseRegion: string;
  ip: string;
  userAgent: string;
}): Promise<void> {
  const mode = getStorageMode();
  if (mode === 'unconfigured') return;

  const { year, monthKey, dayKey } = getShanghaiDateParts();
  const safePath = normalizeTrackedPath(params.path);
  const safeRegion = params.coarseRegion.slice(0, 40) || '本地 / 未知区域';

  // Period-scoped irreversible hashes (raw IP is immediately discarded)
  const dayVisitor = buildVisitorFingerprint(params.ip, params.userAgent, dayKey);
  const monthVisitor = buildVisitorFingerprint(params.ip, params.userAgent, monthKey);
  const yearVisitor = buildVisitorFingerprint(params.ip, params.userAgent, year);

  if (mode === 'redis') {
    const cfg = getRedisConfig()!;
    const dailyPvKey = `${KEY_PREFIX}:pv:d:${dayKey}`;
    const dailyUvKey = `${KEY_PREFIX}:uv:d:${dayKey}`;
    const monthlyPvKey = `${KEY_PREFIX}:pv:m:${monthKey}`;
    const monthlyUvKey = `${KEY_PREFIX}:uv:m:${monthKey}`;
    const yearlyPvKey = `${KEY_PREFIX}:pv:y:${year}`;
    const yearlyUvKey = `${KEY_PREFIX}:uv:y:${year}`;

    const commands: (string | number)[][] = [
      ['INCR', `${KEY_PREFIX}:pv:total`],
      ['INCR', dailyPvKey],
      ['EXPIRE', dailyPvKey, 60 * 60 * 24 * 90],
      ['PFADD', dailyUvKey, dayVisitor],
      ['EXPIRE', dailyUvKey, 60 * 60 * 24 * 90],
      ['INCR', monthlyPvKey],
      ['EXPIRE', monthlyPvKey, 60 * 60 * 24 * 450],
      ['PFADD', monthlyUvKey, monthVisitor],
      ['EXPIRE', monthlyUvKey, 60 * 60 * 24 * 450],
      ['INCR', yearlyPvKey],
      ['PFADD', yearlyUvKey, yearVisitor],
      ['ZINCRBY', `${KEY_PREFIX}:regions:all`, 1, safeRegion],
      ['ZINCRBY', `${KEY_PREFIX}:pages:all`, 1, safePath],
    ];
    await runRedisPipeline(cfg, commands);
    return;
  }

  // Local dev JSON file store
  const data = await readLocalDevData();
  data.totalPv += 1;
  data.dailyPv[dayKey] = (data.dailyPv[dayKey] ?? 0) + 1;
  data.monthlyPv[monthKey] = (data.monthlyPv[monthKey] ?? 0) + 1;
  data.yearlyPv[year] = (data.yearlyPv[year] ?? 0) + 1;

  data.dailyUv[dayKey] = Array.from(new Set([...(data.dailyUv[dayKey] ?? []), dayVisitor]));
  data.monthlyUv[monthKey] = Array.from(
    new Set([...(data.monthlyUv[monthKey] ?? []), monthVisitor])
  );
  data.yearlyUv[year] = Array.from(new Set([...(data.yearlyUv[year] ?? []), yearVisitor]));

  data.regions[safeRegion] = (data.regions[safeRegion] ?? 0) + 1;
  data.pages[safePath] = (data.pages[safePath] ?? 0) + 1;

  await writeLocalDevData(data);
}

export async function getAnalyticsSnapshot(): Promise<AnalyticsSnapshot> {
  const mode = getStorageMode();
  const { year, monthKey, dayKey } = getShanghaiDateParts();
  const dayKeys = getRecentDayKeys(30);
  const monthKeys = getRecentMonthKeys(12);
  const yearKeys = getRecentYearKeys(5);

  const empty: AnalyticsSnapshot = {
    storageMode: mode,
    timezone: 'Asia/Shanghai (UTC+8)',
    generatedAt: new Date().toISOString(),
    summary: {
      todayUv: 0,
      todayPv: 0,
      monthUv: 0,
      monthPv: 0,
      yearUv: 0,
      yearPv: 0,
      totalPv: 0,
    },
    daily: dayKeys.map((d) => ({ ...d, uv: 0, pv: 0 })),
    monthly: monthKeys.map((m) => ({ ...m, uv: 0, pv: 0 })),
    yearly: yearKeys.map((y) => ({ ...y, uv: 0, pv: 0 })),
    regions: [],
    pages: [],
  };

  if (mode === 'unconfigured') {
    return empty;
  }

  if (mode === 'redis') {
    const cfg = getRedisConfig()!;
    const cmds: (string | number)[][] = [['GET', `${KEY_PREFIX}:pv:total`]];

    for (const d of dayKeys) {
      cmds.push(['GET', `${KEY_PREFIX}:pv:d:${d.key}`]);
      cmds.push(['PFCOUNT', `${KEY_PREFIX}:uv:d:${d.key}`]);
    }
    for (const m of monthKeys) {
      cmds.push(['GET', `${KEY_PREFIX}:pv:m:${m.key}`]);
      cmds.push(['PFCOUNT', `${KEY_PREFIX}:uv:m:${m.key}`]);
    }
    for (const y of yearKeys) {
      cmds.push(['GET', `${KEY_PREFIX}:pv:y:${y.key}`]);
      cmds.push(['PFCOUNT', `${KEY_PREFIX}:uv:y:${y.key}`]);
    }
    cmds.push(['ZREVRANGE', `${KEY_PREFIX}:regions:all`, 0, 19, 'WITHSCORES']);
    cmds.push(['ZREVRANGE', `${KEY_PREFIX}:pages:all`, 0, 9, 'WITHSCORES']);

    const results = await runRedisPipeline(cfg, cmds);
    let idx = 0;
    const totalPv = Number(results[idx++] ?? 0) || 0;

    const daily: TimeBucketStat[] = dayKeys.map((d) => {
      const pv = Number(results[idx++] ?? 0) || 0;
      const uv = Number(results[idx++] ?? 0) || 0;
      return { key: d.key, label: d.label, uv, pv };
    });

    const monthly: TimeBucketStat[] = monthKeys.map((m) => {
      const pv = Number(results[idx++] ?? 0) || 0;
      const uv = Number(results[idx++] ?? 0) || 0;
      return { key: m.key, label: m.label, uv, pv };
    });

    const yearly: TimeBucketStat[] = yearKeys.map((y) => {
      const pv = Number(results[idx++] ?? 0) || 0;
      const uv = Number(results[idx++] ?? 0) || 0;
      return { key: y.key, label: y.label, uv, pv };
    });

    const rawRegions = (results[idx++] as string[]) ?? [];
    const regionPairs: { region: string; count: number }[] = [];
    for (let i = 0; i < rawRegions.length; i += 2) {
      regionPairs.push({
        region: String(rawRegions[i]),
        count: Number(rawRegions[i + 1] ?? 0) || 0,
      });
    }
    const regionTotal = regionPairs.reduce((acc, r) => acc + r.count, 0) || 1;
    const regions: RegionStat[] = regionPairs.map((r) => ({
      ...r,
      share: Math.round((r.count / regionTotal) * 1000) / 10,
    }));

    const rawPages = (results[idx++] as string[]) ?? [];
    const pages: PageStat[] = [];
    for (let i = 0; i < rawPages.length; i += 2) {
      const p = String(rawPages[i]);
      pages.push({
        path: p,
        label: PAGE_LABELS[p] ?? p,
        count: Number(rawPages[i + 1] ?? 0) || 0,
      });
    }

    const todayRow = daily.find((d) => d.key === dayKey);
    const monthRow = monthly.find((m) => m.key === monthKey);
    const yearRow = yearly.find((y) => y.key === year);

    return {
      storageMode: 'redis',
      timezone: 'Asia/Shanghai (UTC+8)',
      generatedAt: new Date().toISOString(),
      summary: {
        todayUv: todayRow?.uv ?? 0,
        todayPv: todayRow?.pv ?? 0,
        monthUv: monthRow?.uv ?? 0,
        monthPv: monthRow?.pv ?? 0,
        yearUv: yearRow?.uv ?? 0,
        yearPv: yearRow?.pv ?? 0,
        totalPv,
      },
      daily,
      monthly,
      yearly,
      regions,
      pages,
    };
  }

  // Local dev mode
  const data = await readLocalDevData();
  const daily: TimeBucketStat[] = dayKeys.map((d) => ({
    key: d.key,
    label: d.label,
    pv: data.dailyPv[d.key] ?? 0,
    uv: data.dailyUv[d.key]?.length ?? 0,
  }));
  const monthly: TimeBucketStat[] = monthKeys.map((m) => ({
    key: m.key,
    label: m.label,
    pv: data.monthlyPv[m.key] ?? 0,
    uv: data.monthlyUv[m.key]?.length ?? 0,
  }));
  const yearly: TimeBucketStat[] = yearKeys.map((y) => ({
    key: y.key,
    label: y.label,
    pv: data.yearlyPv[y.key] ?? 0,
    uv: data.yearlyUv[y.key]?.length ?? 0,
  }));

  const sortedRegions = Object.entries(data.regions)
    .map(([region, count]) => ({ region, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 20);
  const regionTotal = sortedRegions.reduce((acc, r) => acc + r.count, 0) || 1;
  const regions: RegionStat[] = sortedRegions.map((r) => ({
    ...r,
    share: Math.round((r.count / regionTotal) * 1000) / 10,
  }));

  const pages: PageStat[] = Object.entries(data.pages)
    .map(([p, count]) => ({ path: p, label: PAGE_LABELS[p] ?? p, count }))
    .sort((a, b) => b.count - a.count);

  const todayRow = daily.find((d) => d.key === dayKey);
  const monthRow = monthly.find((m) => m.key === monthKey);
  const yearRow = yearly.find((y) => y.key === year);

  return {
    storageMode: 'local-dev',
    timezone: 'Asia/Shanghai (UTC+8)',
    generatedAt: new Date().toISOString(),
    summary: {
      todayUv: todayRow?.uv ?? 0,
      todayPv: todayRow?.pv ?? 0,
      monthUv: monthRow?.uv ?? 0,
      monthPv: monthRow?.pv ?? 0,
      yearUv: yearRow?.uv ?? 0,
      yearPv: yearRow?.pv ?? 0,
      totalPv: data.totalPv,
    },
    daily,
    monthly,
    yearly,
    regions,
    pages,
  };
}
