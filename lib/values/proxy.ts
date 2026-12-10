import { createHash } from 'node:crypto';

const defaultOrigin = 'https://blog.teambotics.app';
const digest = /^[a-f0-9]{64}$/;
type ValuesHeader = {
  schemaVersion: number;
  revision: string;
  authorityRevision: string;
  generatedAt: string;
  sourcePostCount: number;
  sourcePostSlugs: unknown[];
  sourcePosts: Array<{slug?: unknown; sha256?: unknown}>;
  items: unknown[];
  agentPlaybook: unknown[];
  intro: string;
};

function isReviewedValues(doc: unknown): doc is ValuesHeader {
  if (!doc || typeof doc !== 'object') return false;
  const d = doc as ValuesHeader;
  return d.schemaVersion === 1 && digest.test(d.revision) && digest.test(d.authorityRevision) &&
    Number.isFinite(Date.parse(d.generatedAt)) && typeof d.intro === 'string' &&
    Array.isArray(d.items) && d.items.length > 0 && Array.isArray(d.agentPlaybook) &&
    Number.isSafeInteger(d.sourcePostCount) && d.sourcePostCount > 0 &&
    Array.isArray(d.sourcePostSlugs) && Array.isArray(d.sourcePosts) &&
    d.sourcePostCount === d.sourcePosts.length && d.sourcePostCount === d.sourcePostSlugs.length &&
    new Set(d.sourcePostSlugs).size === d.sourcePostCount &&
    d.sourcePosts.every((p,i) => p && typeof p.slug === 'string' &&
      p.slug === d.sourcePostSlugs[i] && typeof p.sha256 === 'string' && digest.test(p.sha256));
}

export async function proxyReviewedValues(origin = defaultOrigin, fetcher = fetch): Promise<Response> {
  const headers = { 'Cache-Control': 'no-store' };
  try {
    const host = new URL(origin);
    if (host.username || host.password || (host.protocol !== 'https:' &&
        !(host.protocol === 'http:' && ['127.0.0.1', 'localhost'].includes(host.hostname)))) {
      throw new Error('Invalid values origin');
    }
    const res = await fetcher(new URL('/values.json', host), { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(8000) });
    if (!res.ok || !res.headers.get('content-type')?.includes('application/json')) throw new Error('Invalid values response');
    const doc: unknown = await res.json();
    if (!isReviewedValues(doc)) throw new Error('Values coverage or revision is missing');
    const { revision, ...payload } = doc;
    if (createHash('sha256').update(JSON.stringify(payload), 'utf8').digest('hex') !== revision) {
      throw new Error('Values revision does not match its payload');
    }
    return Response.json(doc, { headers });
  } catch {
    // Never pass off an independently cached or legacy corpus as current.
    return Response.json({ error: 'The reviewed blog values are temporarily unavailable.' }, { status: 503, headers });
  }
}
