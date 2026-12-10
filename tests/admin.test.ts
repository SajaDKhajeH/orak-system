import assert from 'node:assert/strict';
import { test } from 'node:test';
import { deliveryTimes, projectTypes } from '../src/data/project-request.ts';
import { ApiError, UnauthorizedError, createApi } from '../src/scripts/admin/api.ts';
import { barPercents, describeDetails, formatBudget, formatDay, statusLabel, telHref, STATUSES, type Labels } from '../src/scripts/admin/format.ts';
import { buildPageView, sendPageView } from '../src/scripts/visit-beacon.ts';

const labels: Labels = {
  projectTypes: Object.fromEntries(projectTypes.map((t) => [t.id, t.label.fa])),
  deliveryTimes: Object.fromEntries(deliveryTimes.map((d) => [d.id, d.label.fa])),
  fields: Object.fromEntries(projectTypes.map((t) => [t.id, Object.fromEntries(t.fields.map((f) => [f.key, {
    legend: f.legend.fa, options: Object.fromEntries(f.options.map((o) => [o.id, o.label.fa])),
  }]))])),
};

test('status labels cover every status the API can return', () => {
  for (const status of STATUSES) assert.notEqual(statusLabel(status), status);
  assert.equal(statusLabel('unknown-future-status'), 'unknown-future-status');
});

test('tel links only for plain phone numbers', () => {
  assert.equal(telHref('09123456789'), 'tel:09123456789');
  assert.equal(telHref('+989123456789'), 'tel:+989123456789');
  assert.equal(telHref('javascript:alert(1)'), null);
  assert.equal(telHref('0912 345'), null);
});

test('bar widths are relative to the largest value and never hide a non-zero value', () => {
  assert.deepEqual(barPercents([10, 5, 0]), [100, 50, 0]);
  assert.deepEqual(barPercents([1000, 1]), [100, 2]);
  assert.deepEqual(barPercents([0, 0]), [0, 0]);
  assert.deepEqual(barPercents([]), []);
});

test('formatting handles missing budget and keeps calendar days unshifted', () => {
  assert.equal(formatBudget(null), '—');
  assert.match(formatBudget(1500000), /تومان$/);
  // 2026-12-10 is 19 Azar 1405 in the Persian calendar; no timezone may move it to another day.
  assert.match(formatDay('2026-12-10', true), /۱۹/);
});

test('request details use the form labels, "other" text and skip empty answers', () => {
  const rows = describeDetails('android', {
    category: 'shop', categoryOther: null, features: ['chat', 'other'], featuresOther: 'اسکنر',
    audience: ['general-users'], audienceOther: null, designType: null, userMode: null, uiStyle: 'modern',
  }, labels);
  const byValue = rows.map((r) => r.value);
  assert.ok(byValue.some((v) => v.includes('سایر: اسکنر')));
  assert.ok(!rows.some((r) => r.value === 'chat'), 'ids are translated to labels');
  assert.ok(!rows.some((r) => r.label === 'نوع طراحی'), 'unanswered fields are left out');
  assert.equal(rows.length, 4);
});

test('request details fall back to the raw id for an option the page does not know', () => {
  const rows = describeDetails('website', {
    category: 'brand-new-category', categoryOther: null, features: [], featuresOther: null,
    audience: [], audienceOther: null, designType: null, userMode: null, uiStyle: null,
  }, labels);
  assert.equal(rows[0].value, 'brand-new-category');
});

test('every project-type and option id the form defines has a Persian label for the admin', () => {
  for (const t of projectTypes) {
    assert.ok(labels.projectTypes[t.id]);
    for (const f of t.fields) for (const o of f.options) assert.ok(labels.fields[t.id][f.key].options[o.id]);
  }
});

function fakeFetch(status: number, body: unknown = {}) {
  const calls: { url: string; init: RequestInit }[] = [];
  const impl = (async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    return new Response(JSON.stringify(body), { status });
  }) as unknown as typeof fetch;
  return { impl, calls };
}

test('admin api sends the session cookie and maps 401 to UnauthorizedError', async () => {
  const ok = fakeFetch(200, { username: 'owner' });
  assert.equal(await createApi('https://api.example', ok.impl).currentUser(), 'owner');
  assert.equal(ok.calls[0].init.credentials, 'include');
  assert.equal(ok.calls[0].url, 'https://api.example/sessions/current');

  assert.equal(await createApi('https://api.example', fakeFetch(401).impl).currentUser(), null);
  await assert.rejects(createApi('https://api.example', fakeFetch(401).impl).stats(30, false), UnauthorizedError);
  await assert.rejects(createApi('https://api.example', fakeFetch(500).impl).stats(30, false), ApiError);
});

test('admin api login results and request URLs', async () => {
  assert.equal(await createApi('https://a', fakeFetch(201).impl).login('u', 'p'), 'ok');
  assert.equal(await createApi('https://a', fakeFetch(401).impl).login('u', 'p'), 'invalid');
  assert.equal(await createApi('https://a', fakeFetch(429).impl).login('u', 'p'), 'rate-limited');
  assert.equal(await createApi('https://a', fakeFetch(500).impl).login('u', 'p'), 'error');

  const list = fakeFetch(200, { items: [], page: 1, pageSize: 25, total: 0, countsByStatus: {} });
  await createApi('https://a', list.impl).requests('inReview', 2, 25);
  assert.equal(list.calls[0].url, 'https://a/project-requests?page=2&pageSize=25&status=inReview');

  const patch = fakeFetch(200, {});
  await createApi('https://a', patch.impl).setStatus('11111111-2222-4333-8444-555555555555', 'done');
  assert.equal(patch.calls[0].init.method, 'PATCH');
  assert.equal(patch.calls[0].init.body, '{"status":"done"}');
});

test('visit beacon: path only, external referrer kept, own site and admin skipped, Do Not Track honoured', () => {
  const location = { pathname: '/fa/services/', hostname: 'orak-system.ir' };
  assert.deepEqual(buildPageView({ location, referrer: '', doNotTrack: null }), { path: '/fa/services/' });
  assert.deepEqual(buildPageView({ location, referrer: 'https://t.me/x', doNotTrack: null }), { path: '/fa/services/', referrer: 'https://t.me/x' });
  assert.deepEqual(buildPageView({ location, referrer: 'https://orak-system.ir/fa/', doNotTrack: null }), { path: '/fa/services/' });
  assert.deepEqual(buildPageView({ location, referrer: 'garbage', doNotTrack: null }), { path: '/fa/services/' });
  assert.equal(buildPageView({ location, referrer: '', doNotTrack: '1' }), null);
  assert.equal(buildPageView({ location: { pathname: '/admin/', hostname: 'orak-system.ir' }, referrer: '', doNotTrack: null }), null);
});

test('visit beacon never throws and sends no credentials', async () => {
  const ok = fakeFetch(204);
  await sendPageView('https://a/page-views', { path: '/' }, ok.impl);
  assert.equal(ok.calls[0].init.credentials, 'omit');
  assert.equal(ok.calls[0].init.keepalive, true);
  await sendPageView('https://a/page-views', { path: '/' }, (async () => { throw new TypeError('offline'); }) as typeof fetch);
});
