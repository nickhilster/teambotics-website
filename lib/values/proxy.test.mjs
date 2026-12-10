import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import test from 'node:test';
import { proxyReviewedValues } from './proxy.ts';
import { wouldChangePublishedPost } from '../blog/publishing-policy.ts';
const payload = {
  schemaVersion:1,authorityRevision:'b'.repeat(64),generatedAt:'2026-12-10T12:00:00.000Z',
  sourcePostCount:1,sourcePostSlugs:['one'],sourcePosts:[{slug:'one',sha256:'c'.repeat(64)}],
  intro:'Intro',items:[{title:'One'}],agentPlaybook:['Review first'],
};
const source = { ...payload, revision: createHash('sha256').update(JSON.stringify(payload), 'utf8').digest('hex') };
test('API returns exactly the upstream structured document without a second cache', async()=>{
  const res = await proxyReviewedValues('http://127.0.0.1:4173',async (url, init)=>{
    assert.equal(url.href,'http://127.0.0.1:4173/values.json');
    assert.equal(init.cache,'no-store'); assert.equal(init.redirect,'error');
    return Response.json(source);
  });
  assert.equal(res.status,200); assert.equal(res.headers.get('cache-control'),'no-store');
  assert.deepEqual(await res.json(),source);
});
test('unreadable, forbidden and stale upstream never return a falsely current success',async()=>{
  for(const f of [
    async()=>new Response('Forbidden',{status:403}),
    async()=>new Response('not ready',{status:503}),
    async()=>Response.json({...source,sourcePostCount:2}),
    async()=>Response.json({...source,intro:'Unverified text'}),
    async()=>Response.json({...source,sourcePostSlugs:['other']}),
    async()=>{throw Error('timeout');},
  ]) {
    const res=await proxyReviewedValues(undefined,f);
    assert.equal(res.status,503);
    assert.equal(res.headers.get('cache-control'),'no-store');
  }
});
test('admin may draft, but every attempt to publish or mutate an existing publication is routed to review',()=>{
  assert.equal(wouldChangePublishedPost('draft'),false);
  assert.equal(wouldChangePublishedPost('draft','draft'),false);
  assert.equal(wouldChangePublishedPost('published','draft'),true);
  assert.equal(wouldChangePublishedPost(undefined,'published'),true);
  assert.equal(wouldChangePublishedPost('draft','published'),true);
});
