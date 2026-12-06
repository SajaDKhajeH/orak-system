import assert from 'node:assert/strict';
import { test } from 'node:test';
import { deliveryTimes, projectTypes } from '../src/data/project-request.ts';
import { submitProjectRequest } from '../src/scripts/project-request/api.ts';
import {
  buildPayload, emptyState, formatBudgetInput, normalizeDigits, normalizePhone, parseBudget, serverKeyToFormKey, validateForm,
  type FormState,
} from '../src/scripts/project-request/logic.ts';

const deliveryIds = deliveryTimes.map((d) => d.id);
const ID = '11111111-2222-4333-8444-555555555555';

function state(patch: Partial<FormState> = {}): FormState {
  return { ...emptyState(), projectType: 'android', fullName: 'Ali', phone: '09123456789', choices: { category: 'shop' }, ...patch };
}

test('digits: Persian and Arabic-Indic become Latin', () => {
  assert.equal(normalizeDigits('۰۹۱۲٣٤٥'), '0912345');
});

test('phone: flexible formats accepted, junk rejected', () => {
  assert.equal(normalizePhone('۰۹۱۲ ۳۴۵ ۶۷۸۹'), '09123456789');
  assert.equal(normalizePhone('+98 (912) 345-6789'), '+989123456789');
  assert.equal(normalizePhone('021-88888888'), '02188888888');
  assert.equal(normalizePhone('12345'), null);
  assert.equal(normalizePhone('0912abc6789'), null);
  assert.equal(normalizePhone('1234567890123456'), null);
  assert.equal(normalizePhone(''), null);
});

test('budget: parsing, separators, negatives, size', () => {
  assert.deepEqual(parseBudget(''), { ok: true, value: undefined });
  assert.deepEqual(parseBudget('50,000,000'), { ok: true, value: 50_000_000 });
  assert.deepEqual(parseBudget('۵۰٬۰۰۰'), { ok: true, value: 50_000 });
  assert.deepEqual(parseBudget('0'), { ok: true, value: 0 });
  assert.deepEqual(parseBudget('-5'), { ok: false, error: 'budgetNegative' });
  assert.deepEqual(parseBudget('12.5'), { ok: false, error: 'budgetInvalid' });
  assert.deepEqual(parseBudget('abc'), { ok: false, error: 'budgetInvalid' });
  assert.deepEqual(parseBudget('9'.repeat(16)), { ok: false, error: 'budgetLarge' });
});

test('budget: live formatting groups thousands and keeps a leading minus', () => {
  assert.equal(formatBudgetInput('50000000'), '50,000,000');
  assert.equal(formatBudgetInput('۵۰۰۰۰'), '50,000');
  assert.equal(formatBudgetInput('1,2a3'), '123');
  assert.equal(formatBudgetInput('-1500'), '-1,500');
  assert.equal(formatBudgetInput(''), '');
});

test('validation: required fields, other-text, and per-type required choice', () => {
  assert.deepEqual(validateForm(emptyState(), projectTypes), { projectType: 'typeRequired', fullName: 'fullNameRequired', phone: 'phoneRequired' });

  const noCategory = validateForm(state({ choices: {} }), projectTypes);
  assert.equal(noCategory['details.category'], 'categoryRequired');

  const otherNoText = validateForm(state({ choices: { category: 'other' } }), projectTypes);
  assert.equal(otherNoText['details.categoryOther'], 'otherRequired');

  const featureOther = validateForm(state({ choices: { category: 'shop', features: ['other'] } }), projectTypes);
  assert.equal(featureOther['details.featuresOther'], 'otherRequired');

  assert.deepEqual(validateForm(state(), projectTypes), {});
  assert.equal(validateForm(state({ budget: '-1' }), projectTypes).budget, 'budgetNegative');
  assert.equal(validateForm(state({ fullName: '   ' }), projectTypes).fullName, 'fullNameRequired');
});

test('payload: only the selected type\'s fields are sent (stale values from another type are dropped)', () => {
  // The user filled windows-only answers, then switched to android. Even if they leaked into state, they must not be sent.
  const leaked = state({
    choices: { category: 'shop', userMode: 'single-user', designType: 'custom', features: ['chat', 'printing'], uiStyle: 'modern', audience: ['general-users'] },
  });
  const payload = buildPayload(leaked, projectTypes, deliveryIds, ID);
  assert.deepEqual(payload.projectDetails, { category: 'shop', features: ['chat'], audience: ['general-users'], uiStyle: 'modern' });
  assert.equal('userMode' in payload.projectDetails, false);
  assert.equal('designType' in payload.projectDetails, false);
});

test('payload: website carries only website fields', () => {
  const s = state({ projectType: 'website', choices: { category: 'corporate', designType: 'template', uiStyle: 'modern', userMode: 'multi-user' } });
  assert.deepEqual(buildPayload(s, projectTypes, deliveryIds, ID).projectDetails, { category: 'corporate', designType: 'template' });
});

test('payload: other text only travels with the "other" option', () => {
  const withOther = state({ choices: { category: 'other', features: ['chat', 'other'] }, others: { categoryOther: ' pets ', featuresOther: 'x', audienceOther: 'stale' } });
  const d = buildPayload(withOther, projectTypes, deliveryIds, ID).projectDetails;
  assert.equal(d.categoryOther, 'pets');
  assert.equal(d.featuresOther, 'x');
  assert.equal('audienceOther' in d, false);

  const without = state({ choices: { category: 'shop', features: ['chat'] }, others: { categoryOther: 'stale', featuresOther: 'stale' } });
  const d2 = buildPayload(without, projectTypes, deliveryIds, ID).projectDetails;
  assert.equal('categoryOther' in d2, false);
  assert.equal('featuresOther' in d2, false);
});

test('payload: numeric budget, normalised phone, optional fields omitted, honeypot only when filled', () => {
  const full = buildPayload(state({ phone: '۰۹۱۲۳۴۵۶۷۸۹', budget: '50,000,000', deliveryTime: '1-3-months', description: ' hi ' }), projectTypes, deliveryIds, ID);
  assert.equal(full.budget, 50_000_000);
  assert.equal(typeof full.budget, 'number');
  assert.equal(full.applicant.phone, '09123456789');
  assert.equal(full.desiredDeliveryTime, '1-3-months');
  assert.equal(full.description, 'hi');
  assert.equal(full.clientRequestId, ID);
  assert.equal('website' in full, false);

  const minimal = buildPayload(state(), projectTypes, deliveryIds, ID);
  for (const key of ['budget', 'desiredDeliveryTime', 'description', 'website']) assert.equal(key in minimal, false, key);
  assert.equal(buildPayload(state({ budget: '0' }), projectTypes, deliveryIds, ID).budget, 0);
  assert.equal(buildPayload(state({ deliveryTime: 'bogus' }), projectTypes, deliveryIds, ID).desiredDeliveryTime, undefined);
  assert.equal(buildPayload(state({ website: 'http://spam' }), projectTypes, deliveryIds, ID).website, 'http://spam');
});

test('every option id is unique per field and matches the backend naming style', () => {
  for (const type of projectTypes) for (const field of type.fields) {
    const ids = field.options.map((o) => o.id);
    assert.equal(new Set(ids).size, ids.length, `${type.id}.${field.key}`);
    for (const id of ids) assert.match(id, /^[a-z0-9-]+$/);
  }
});

test('server error keys map to form keys', () => {
  assert.equal(serverKeyToFormKey('applicant.phone'), 'phone');
  assert.equal(serverKeyToFormKey('projectDetails.category'), 'details.category');
  assert.equal(serverKeyToFormKey('budget'), 'budget');
});

// ---- API layer: success is only a 2xx that echoes our id --------------------------------------------------------

const payload = buildPayload(state(), projectTypes, deliveryIds, ID);
const config = { endpoint: 'https://api.example/project-requests', timeoutMs: 50 };
const reply = (status: number, body?: unknown, raw?: string) => (async () => new Response(raw ?? (body === undefined ? '' : JSON.stringify(body)), { status })) as unknown as typeof fetch;

test('api: 201 with the echoed id is success', async () => {
  assert.deepEqual(await submitProjectRequest(payload, config, reply(201, { id: ID })), { kind: 'ok', id: ID });
});

test('api: 2xx without a valid body is never reported as success', async () => {
  assert.equal((await submitProjectRequest(payload, config, reply(200, undefined, '<html>proxy</html>'))).kind, 'invalid-response');
  assert.equal((await submitProjectRequest(payload, config, reply(200, {}))).kind, 'invalid-response');
  assert.equal((await submitProjectRequest(payload, config, reply(201, { id: 'other-id' }))).kind, 'invalid-response');
});

test('api: error statuses', async () => {
  const v = await submitProjectRequest(payload, config, reply(400, { errors: { 'applicant.phone': ['bad'] } }));
  assert.deepEqual(v, { kind: 'validation', fieldErrors: { 'applicant.phone': 'bad' } });
  assert.equal((await submitProjectRequest(payload, config, reply(422, {}))).kind, 'validation');
  assert.equal((await submitProjectRequest(payload, config, reply(429))).kind, 'rate-limited');
  for (const status of [401, 403, 404, 409, 500, 503]) assert.deepEqual(await submitProjectRequest(payload, config, reply(status, { title: 'x' })), { kind: 'server-error', status });
});

test('api: network failure and timeout are distinguished', async () => {
  const offline = (async () => { throw new TypeError('Failed to fetch'); }) as unknown as typeof fetch;
  assert.equal((await submitProjectRequest(payload, config, offline)).kind, 'network');
  const hang = ((_: unknown, init?: RequestInit) => new Promise((_resolve, reject) => {
    init?.signal?.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')));
  })) as unknown as typeof fetch;
  assert.equal((await submitProjectRequest(payload, config, hang)).kind, 'timeout');
});

test('api: request is JSON, credential-less, to the configured endpoint', async () => {
  let seen: { url: string; init?: RequestInit } | undefined;
  const spy = (async (url: string, init?: RequestInit) => { seen = { url, init }; return new Response(JSON.stringify({ id: ID }), { status: 201 }); }) as unknown as typeof fetch;
  await submitProjectRequest(payload, config, spy);
  assert.equal(seen?.url, config.endpoint);
  assert.equal(seen?.init?.method, 'POST');
  assert.equal(seen?.init?.credentials, 'omit');
  assert.deepEqual(JSON.parse(String(seen?.init?.body)), payload);
});
