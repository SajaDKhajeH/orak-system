// DOM wiring of the admin page. Every value that comes from the API is inserted with textContent, never as HTML:
// project requests contain text typed by anonymous visitors.
import { ApiError, UnauthorizedError, createApi, type AdminApi, type PageViewStats, type ProjectRequest } from './api.ts';
import {
  STATUSES, barPercents, describeDetails, formatBudget, formatDateTime, formatDay, formatNumber, statusLabel, telHref,
  type Labels, type Status,
} from './format.ts';

const config = JSON.parse(document.getElementById('admin-config')!.textContent!) as { apiBaseUrl: string; labels: Labels };
const api: AdminApi = createApi(config.apiBaseUrl);
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

function h<K extends keyof HTMLElementTagNameMap>(
  tag: K, props: { class?: string; text?: string; title?: string; attrs?: Record<string, string> } = {}, ...children: (Node | string)[]
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (props.class) node.className = props.class;
  if (props.text !== undefined) node.textContent = props.text;
  if (props.title) node.title = props.title;
  for (const [key, value] of Object.entries(props.attrs ?? {})) node.setAttribute(key, value);
  node.append(...children);
  return node;
}

const SVG = 'http://www.w3.org/2000/svg';
const svg = (tag: string, attrs: Record<string, string>, ...children: Node[]) => {
  const node = document.createElementNS(SVG, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  node.append(...children);
  return node;
};

// ---------- views ----------
function show(view: 'login' | 'dashboard') {
  $('login-view').hidden = view !== 'login';
  $('dashboard-view').hidden = view !== 'dashboard';
}

function showError(message: string | null) {
  const box = $('global-error');
  box.textContent = message ?? '';
  box.hidden = !message;
}

/** Runs a data call; a lost session returns to the login form, any other failure is reported on the page. */
async function guarded<T>(work: () => Promise<T>): Promise<T | undefined> {
  try {
    showError(null);
    return await work();
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      show('login');
      $('login-error').hidden = false;
      $('login-error').textContent = 'نشست شما پایان یافته است. دوباره وارد شوید.';
    } else if (error instanceof ApiError) {
      showError('ارتباط با سرور برقرار نشد یا سرور خطا داد. کمی بعد دوباره تلاش کنید.');
    } else {
      throw error;
    }
    return undefined;
  }
}

// ---------- login ----------
const loginForm = $<HTMLFormElement>('login-form');
loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = new FormData(loginForm);
  const error = $('login-error');
  const submit = loginForm.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  submit.disabled = true;
  error.hidden = true;

  const result = await api.login(String(data.get('username') ?? ''), String(data.get('password') ?? ''));
  submit.disabled = false;

  if (result === 'ok') {
    loginForm.reset();
    await openDashboard();
    return;
  }
  error.textContent = {
    invalid: 'نام کاربری یا کلمه عبور درست نیست.',
    'rate-limited': 'تلاش‌های ناموفق زیاد بود. چند دقیقه بعد دوباره امتحان کنید.',
    error: 'ارتباط با سرور برقرار نشد. کمی بعد دوباره تلاش کنید.',
  }[result];
  error.hidden = false;
});

$('logout').addEventListener('click', async () => {
  await api.logout();
  show('login');
});

// ---------- tabs ----------
const tabs = [
  { tab: $('tab-stats'), panel: $('panel-stats'), load: () => loadStats() },
  { tab: $('tab-requests'), panel: $('panel-requests'), load: () => loadRequests() },
];
function selectTab(index: number, focus = false) {
  tabs.forEach(({ tab, panel }, i) => {
    tab.setAttribute('aria-selected', String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
    panel.hidden = i !== index;
  });
  if (focus) tabs[index].tab.focus();
  void tabs[index].load();
}
tabs.forEach(({ tab }, index) => {
  tab.addEventListener('click', () => selectTab(index));
  tab.addEventListener('keydown', (event) => {
    // RTL: the first tab is on the right, so ArrowLeft moves to the next one.
    if (event.key === 'ArrowLeft') selectTab((index + 1) % tabs.length, true);
    if (event.key === 'ArrowRight') selectTab((index + tabs.length - 1) % tabs.length, true);
  });
});

// ---------- statistics ----------
const statsDays = $<HTMLSelectElement>('stats-days');
const statsBots = $<HTMLInputElement>('stats-bots');
statsDays.addEventListener('change', () => void loadStats());
statsBots.addEventListener('change', () => void loadStats());
$('stats-refresh').addEventListener('click', () => void loadStats());

async function loadStats() {
  const stats = await guarded(() => api.stats(Number(statsDays.value), statsBots.checked));
  if (stats) renderStats(stats);
}

function emptyNote(text = 'هنوز داده‌ای ثبت نشده است.') {
  return h('p', { class: 'admin-muted', text });
}

function renderStats(stats: PageViewStats) {
  const cards = $('stats-cards');
  const avg = stats.totalViews / stats.days;
  const items: [string, string, string?][] = [
    ['کل بازدیدها', formatNumber(stats.totalViews)],
    ['بازدیدکنندهٔ یکتا (آی‌پی)', formatNumber(stats.uniqueVisitors)],
    ['میانگین بازدید روزانه', formatNumber(Math.round(avg * 10) / 10)],
    ['بازدید ربات‌ها', formatNumber(stats.botViews), stats.includesBots ? 'در مجموع بالا شمرده شده' : 'در مجموع بالا نیامده'],
  ];
  cards.replaceChildren(...items.map(([label, value, note]) =>
    h('div', { class: 'admin-stat' }, h('span', { class: 'admin-muted', text: label }), h('strong', { text: value }),
      ...(note ? [h('small', { class: 'admin-muted', text: note })] : []))));

  renderChart(stats);

  const browserBars = barPercents(stats.browsers.map((b) => b.views));
  $('stats-browsers').replaceChildren(stats.browsers.length === 0 ? emptyNote() : h('ul', { class: 'admin-bars' },
    ...stats.browsers.map((b, i) => h('li', {},
      h('span', { class: 'admin-bars__label', text: b.browser, attrs: { dir: 'auto' } }),
      h('span', { class: 'admin-bars__track' }, h('span', { class: 'admin-bars__fill', attrs: { style: `width:${browserBars[i]}%` } })),
      h('span', { class: 'admin-bars__value', text: `${formatNumber(b.views)} بازدید، ${formatNumber(b.uniqueVisitors)} آی‌پی` })))));

  const pageBars = barPercents(stats.pages.map((p) => p.views));
  $('stats-pages').replaceChildren(stats.pages.length === 0 ? emptyNote() : h('ul', { class: 'admin-bars' },
    ...stats.pages.map((p, i) => h('li', {},
      h('span', { class: 'admin-bars__label admin-bars__label--wide', text: p.path, attrs: { dir: 'ltr' } }),
      h('span', { class: 'admin-bars__track' }, h('span', { class: 'admin-bars__fill', attrs: { style: `width:${pageBars[i]}%` } })),
      h('span', { class: 'admin-bars__value', text: formatNumber(p.views) })))));

  $('stats-visitors').replaceChildren(stats.visitors.length === 0 ? emptyNote() : h('table', { class: 'admin-table' },
    h('thead', {}, h('tr', {}, ...['آی‌پی', 'مرورگر', 'سیستم‌عامل', 'بازدید', 'اولین بازدید', 'آخرین بازدید']
      .map((t) => h('th', { text: t, attrs: { scope: 'col' } })))),
    h('tbody', {}, ...stats.visitors.map((v) => h('tr', {},
      h('td', { text: v.ipAddress, attrs: { dir: 'ltr' }, class: 'admin-mono' }),
      h('td', { text: v.browser, attrs: { dir: 'auto' } }),
      h('td', { text: v.operatingSystem, attrs: { dir: 'auto' } }),
      h('td', { text: formatNumber(v.views) }),
      h('td', { text: formatDateTime(v.firstSeen) }),
      h('td', { text: formatDateTime(v.lastSeen) }))))));
}

function renderChart(stats: PageViewStats) {
  const target = $('stats-chart');
  const max = Math.max(1, ...stats.daily.map((d) => d.views));
  if (stats.totalViews === 0) { target.replaceChildren(emptyNote('در این بازه بازدیدی ثبت نشده است.')); return; }

  const width = 720, height = 220, pad = { top: 12, right: 8, bottom: 28, left: 8 };
  const innerW = width - pad.left - pad.right, innerH = height - pad.top - pad.bottom;
  const slot = innerW / stats.daily.length;
  const barW = Math.max(1, slot * 0.7);

  const chart = svg('svg', {
    viewBox: `0 0 ${width} ${height}`, class: 'admin-chart', role: 'img',
    'aria-label': `نمودار بازدید روزانه در ${formatNumber(stats.days)} روز اخیر؛ بیشترین بازدید یک روز: ${formatNumber(max)}`,
  });
  chart.append(svg('line', { x1: String(pad.left), x2: String(width - pad.right), y1: String(pad.top + innerH), y2: String(pad.top + innerH), class: 'admin-chart__axis' }));

  stats.daily.forEach((d, i) => {
    // RTL page: time runs from right to left, like the rest of the page.
    const x = width - pad.right - (i + 1) * slot + (slot - barW) / 2;
    const barH = (d.views / max) * innerH;
    const bar = svg('rect', {
      x: x.toFixed(2), y: (pad.top + innerH - barH).toFixed(2), width: barW.toFixed(2), height: Math.max(d.views > 0 ? 1 : 0, barH).toFixed(2),
      rx: '2', class: 'admin-chart__bar',
    });
    bar.append(svg('title', {}, document.createTextNode(`${formatDay(d.date, true)}: ${formatNumber(d.views)} بازدید، ${formatNumber(d.uniqueVisitors)} آی‌پی یکتا`)));
    chart.append(bar);
  });

  // Label roughly six evenly spaced days so the labels never collide.
  const step = Math.max(1, Math.ceil(stats.daily.length / 6));
  stats.daily.forEach((d, i) => {
    if (i % step !== 0 && i !== stats.daily.length - 1) return;
    const x = width - pad.right - (i + 0.5) * slot;
    const label = svg('text', { x: x.toFixed(2), y: String(height - 8), 'text-anchor': 'middle', class: 'admin-chart__label' });
    label.textContent = formatDay(d.date);
    chart.append(label);
  });

  target.replaceChildren(chart);
}

// ---------- project requests ----------
const PAGE_SIZE = 25;
let requestFilter: Status | null = null;
let requestPage = 1;
let requestTotal = 0;

$('requests-prev').addEventListener('click', () => { requestPage -= 1; void loadRequests(); });
$('requests-next').addEventListener('click', () => { requestPage += 1; void loadRequests(); });

async function loadRequests() {
  const result = await guarded(() => api.requests(requestFilter, requestPage, PAGE_SIZE));
  if (!result) return;
  requestTotal = result.total;
  requestPage = result.page;

  const all = Object.values(result.countsByStatus).reduce((a, b) => a + b, 0);
  const chips: [Status | null, string, number][] = [[null, 'همه', all], ...STATUSES.map((s): [Status, string, number] => [s, statusLabel(s), result.countsByStatus[s] ?? 0])];
  $('request-filters').replaceChildren(...chips.map(([status, label, count]) => {
    const chip = h('button', { class: 'admin-chip', text: `${label} (${formatNumber(count)})`, attrs: { type: 'button', 'aria-pressed': String(status === requestFilter) } });
    chip.addEventListener('click', () => { requestFilter = status; requestPage = 1; void loadRequests(); });
    return chip;
  }));

  $('request-list').replaceChildren(result.items.length === 0
    ? emptyNote('درخواستی با این وضعیت ثبت نشده است.')
    : h('div', { class: 'admin-requests' }, ...result.items.map(renderRequest)));

  const pages = Math.max(1, Math.ceil(requestTotal / PAGE_SIZE));
  $('requests-page').textContent = `صفحهٔ ${formatNumber(requestPage)} از ${formatNumber(pages)}`;
  ($('requests-prev') as HTMLButtonElement).disabled = requestPage <= 1;
  ($('requests-next') as HTMLButtonElement).disabled = requestPage >= pages;
}

function renderRequest(r: ProjectRequest): HTMLElement {
  const href = telHref(r.phone);
  const phone = href ? h('a', { text: r.phone, attrs: { href, dir: 'ltr' }, class: 'admin-mono' }) : h('span', { text: r.phone, attrs: { dir: 'ltr' } });

  const select = h('select', { attrs: { 'aria-label': `وضعیت درخواست ${r.fullName}` } },
    ...STATUSES.map((s) => h('option', { text: statusLabel(s), attrs: { value: s, ...(s === r.status ? { selected: '' } : {}) } })));
  const note = h('span', { class: 'admin-muted', attrs: { role: 'status' } });
  const badge = h('span', { class: `admin-badge admin-badge--${r.status}`, text: statusLabel(r.status) });
  select.addEventListener('change', async () => {
    const next = select.value as Status;
    select.disabled = true;
    note.textContent = 'در حال ذخیره…';
    const updated = await guarded(() => api.setStatus(r.id, next));
    select.disabled = false;
    if (updated) {
      badge.className = `admin-badge admin-badge--${updated.status}`;
      badge.textContent = statusLabel(updated.status);
      note.textContent = 'ذخیره شد.';
      void loadRequestCounts();
    } else {
      select.value = r.status;
      note.textContent = 'ذخیره نشد.';
    }
  });

  const rows: { label: string; value: string }[] = [
    ...(r.desiredDeliveryTime ? [{ label: 'زمان مورد انتظار', value: config.labels.deliveryTimes[r.desiredDeliveryTime] ?? r.desiredDeliveryTime }] : []),
    ...describeDetails(r.projectType, r.details, config.labels),
    ...(r.description ? [{ label: 'توضیحات', value: r.description }] : []),
    ...(r.statusChangedAt ? [{ label: 'آخرین تغییر وضعیت', value: formatDateTime(r.statusChangedAt) }] : []),
  ];

  return h('details', { class: 'admin-card admin-request' },
    h('summary', {},
      h('span', { class: 'admin-request__name', text: r.fullName, attrs: { dir: 'auto' } }),
      h('span', { class: 'admin-muted', text: config.labels.projectTypes[r.projectType] ?? r.projectType }),
      h('span', { class: 'admin-muted', text: formatDateTime(r.receivedAt) }),
      badge),
    h('div', { class: 'admin-request__body' },
      h('dl', {},
        h('dt', { text: 'شماره تماس' }), h('dd', {}, phone),
        h('dt', { text: 'بودجه' }), h('dd', { text: formatBudget(r.budget) }),
        ...rows.flatMap((row) => [h('dt', { text: row.label }), h('dd', { text: row.value, attrs: { dir: 'auto' }, class: 'admin-pre' })])),
      h('label', { class: 'admin-request__status' }, 'وضعیت پیگیری', select, note)));
}

/** Refreshes only the filter chips' counts after a status change, keeping the open rows as they are. */
async function loadRequestCounts() {
  const result = await guarded(() => api.requests(requestFilter, requestPage, 1));
  if (!result) return;
  const all = Object.values(result.countsByStatus).reduce((a, b) => a + b, 0);
  const counts: (number)[] = [all, ...STATUSES.map((s) => result.countsByStatus[s] ?? 0)];
  const names = ['همه', ...STATUSES.map(statusLabel)];
  $('request-filters').querySelectorAll('button').forEach((chip, i) => { chip.textContent = `${names[i]} (${formatNumber(counts[i])})`; });
}

// ---------- start ----------
async function openDashboard() {
  const user = await guarded(() => api.currentUser());
  if (!user) { show('login'); return; }
  $('user-name').textContent = user;
  show('dashboard');
  selectTab(0);
}

void (async () => {
  try {
    const user = await api.currentUser();
    if (user) await openDashboard(); else show('login');
  } catch {
    show('login');
    const error = $('login-error');
    error.textContent = 'ارتباط با سرور برقرار نشد. کمی بعد صفحه را دوباره باز کنید.';
    error.hidden = false;
  }
})();
