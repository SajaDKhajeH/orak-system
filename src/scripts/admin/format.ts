// Pure helpers for the admin page: formatting and label lookup. No DOM, so Node can test them.

export const STATUSES = ['new', 'inReview', 'contacted', 'done', 'rejected'] as const;
export type Status = (typeof STATUSES)[number];

export const statusLabels: Record<Status, string> = {
  new: 'جدید',
  inReview: 'در حال بررسی',
  contacted: 'تماس گرفته شد',
  done: 'تکمیل‌شده',
  rejected: 'ردشده',
};

export interface Labels {
  projectTypes: Record<string, string>;
  deliveryTimes: Record<string, string>;
  fields: Record<string, Record<string, { legend: string; options: Record<string, string> }>>;
}

export interface RequestDetails {
  category: string;
  categoryOther: string | null;
  features: string[];
  featuresOther: string | null;
  audience: string[];
  audienceOther: string | null;
  designType: string | null;
  userMode: string | null;
  uiStyle: string | null;
}

const numberFormat = new Intl.NumberFormat('fa-IR');
const dateTimeFormat = new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Tehran' });
const dayFormat = new Intl.DateTimeFormat('fa-IR', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const fullDayFormat = new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium', timeZone: 'UTC' });

export const formatNumber = (value: number): string => numberFormat.format(value);

export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? '' : dateTimeFormat.format(date);
}

/** `yyyy-MM-dd` is an Iran-time calendar day already; format it without any timezone shift. */
export function formatDay(day: string, full = false): string {
  const date = new Date(`${day}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return day;
  return (full ? fullDayFormat : dayFormat).format(date);
}

export function formatBudget(toman: number | null): string {
  return toman === null ? '—' : `${formatNumber(toman)} تومان`;
}

export function statusLabel(status: string): string {
  return (statusLabels as Record<string, string>)[status] ?? status;
}

/** Only digits with an optional leading + can become a tel: link; anything else is shown as text. */
export function telHref(phone: string): string | null {
  return /^\+?\d{7,15}$/.test(phone) ? `tel:${phone}` : null;
}

/** Width in percent of each value relative to the largest, with a visible minimum for non-zero values. */
export function barPercents(values: number[]): number[] {
  const max = Math.max(0, ...values);
  if (max === 0) return values.map(() => 0);
  return values.map((v) => (v === 0 ? 0 : Math.max(2, Math.round((v / max) * 100))));
}

const labelOf = (labels: Labels, type: string, field: string, id: string): string =>
  labels.fields[type]?.[field]?.options[id] ?? id;

/** The type-specific answers of one request as label/value rows, empty answers left out. */
export function describeDetails(type: string, d: RequestDetails, labels: Labels): { label: string; value: string }[] {
  const legend = (field: string, fallback: string) => labels.fields[type]?.[field]?.legend ?? fallback;
  const rows: { label: string; value: string }[] = [];
  const add = (label: string, value: string | null | undefined) => { if (value) rows.push({ label, value }); };
  const list = (field: string, ids: string[], other: string | null) => {
    const names = ids.filter((id) => id !== 'other').map((id) => labelOf(labels, type, field, id));
    if (ids.includes('other')) names.push(other ? `سایر: ${other}` : 'سایر');
    return names.join('، ');
  };

  add(legend('category', 'دسته'), d.category === 'other'
    ? `سایر: ${d.categoryOther ?? ''}`.trim()
    : labelOf(labels, type, 'category', d.category));
  add(legend('features', 'امکانات'), list('features', d.features, d.featuresOther));
  add(legend('audience', 'مخاطبان'), list('audience', d.audience, d.audienceOther));
  add(legend('designType', 'نوع طراحی'), d.designType && labelOf(labels, type, 'designType', d.designType));
  add(legend('userMode', 'حالت کاربری'), d.userMode && labelOf(labels, type, 'userMode', d.userMode));
  add(legend('uiStyle', 'سبک رابط کاربری'), d.uiStyle && labelOf(labels, type, 'uiStyle', d.uiStyle));
  return rows;
}
