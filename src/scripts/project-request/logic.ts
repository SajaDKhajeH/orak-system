// Pure, DOM-free form logic: normalisation, validation and payload building.
// Keep this file free of non-erasable TypeScript (enums, namespaces) so Node can run its tests directly.
import { OTHER, type SchemaType } from './schema.ts';

type ProjectTypeDef = SchemaType;
type ChoiceField = SchemaType['fields'][number];

export const LIMITS = { name: 120, other: 300, featuresOther: 1000, description: 3000, budget: 1_000_000_000_000 } as const;

export interface FormState {
  projectType: string;
  fullName: string;
  phone: string;
  /** Raw text of the budget input (may contain separators and non-Latin digits). */
  budget: string;
  deliveryTime: string;
  description: string;
  /** Answers of the active project type only: single value for select/radio, array for checkbox groups. */
  choices: Record<string, string | string[]>;
  others: Record<string, string>;
  /** Honeypot. Real users never fill it. */
  website: string;
}

export type ErrorCode =
  | 'typeRequired' | 'fullNameRequired' | 'fullNameLong' | 'phoneRequired' | 'phoneInvalid'
  | 'budgetNegative' | 'budgetInvalid' | 'budgetLarge' | 'categoryRequired' | 'otherRequired' | 'textLong' | 'summary';

/** Keys: projectType, fullName, phone, budget, deliveryTime, description, details.<field key>. */
export type FormErrors = Record<string, ErrorCode>;

export function emptyState(): FormState {
  return { projectType: '', fullName: '', phone: '', budget: '', deliveryTime: '', description: '', choices: {}, others: {}, website: '' };
}

/** Converts Persian (U+06F0–06F9) and Arabic-Indic (U+0660–0669) digits to Latin digits. */
export function normalizeDigits(value: string): string {
  return value
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

/** Returns the normalised number (Latin digits, optional leading +), or null when it is not a plausible phone number. */
export function normalizePhone(raw: string): string | null {
  const cleaned = normalizeDigits(raw.trim()).replace(/[\s\-().\u200c\u200e\u200f\u00a0]/g, '');
  return /^\+?[0-9]{7,15}$/.test(cleaned) ? cleaned : null;
}

export type BudgetResult = { ok: true; value: number | undefined } | { ok: false; error: 'budgetNegative' | 'budgetInvalid' | 'budgetLarge' };

/** Parses the budget input. Empty means "not provided". Thousands separators (, ٬ space) are ignored. */
export function parseBudget(raw: string): BudgetResult {
  const text = normalizeDigits(raw.trim()).replace(/[,\u066c\s\u200c]/g, '');
  if (text === '') return { ok: true, value: undefined };
  if (/^[-\u2212]/.test(text)) return { ok: false, error: 'budgetNegative' };
  if (!/^[0-9]+$/.test(text)) return { ok: false, error: 'budgetInvalid' };
  const value = Number(text);
  if (!Number.isSafeInteger(value) || value > LIMITS.budget) return { ok: false, error: 'budgetLarge' };
  return { ok: true, value };
}

/** Live formatting while typing: Latin digits grouped by thousands. A leading minus is kept so validation can report it. */
export function formatBudgetInput(raw: string): string {
  const text = normalizeDigits(raw);
  const negative = /^\s*[-\u2212]/.test(text);
  const digits = text.replace(/[^0-9]/g, '').replace(/^0+(?=\d)/, '');
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (negative ? '-' : '') + grouped;
}

export function findType(id: string, types: readonly ProjectTypeDef[]): ProjectTypeDef | undefined {
  return types.find((t) => t.id === id);
}

function clean(value: string): string {
  // eslint-disable-next-line no-control-regex
  return value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim();
}

function selected(field: ChoiceField, state: FormState): string[] {
  const raw = state.choices[field.key];
  const values = Array.isArray(raw) ? raw : raw ? [raw] : [];
  const allowed = new Set(field.options.map((o) => o.id));
  // Schema order, only known ids, no duplicates: stale or tampered values never reach the payload.
  return field.options.map((o) => o.id).filter((id) => values.includes(id) && allowed.has(id));
}

export function validateForm(state: FormState, types: readonly ProjectTypeDef[]): FormErrors {
  const errors: FormErrors = {};
  const type = findType(state.projectType, types);
  if (!type) errors.projectType = 'typeRequired';

  const name = clean(state.fullName);
  if (!name) errors.fullName = 'fullNameRequired';
  else if (name.length > LIMITS.name) errors.fullName = 'fullNameLong';

  if (!state.phone.trim()) errors.phone = 'phoneRequired';
  else if (!normalizePhone(state.phone)) errors.phone = 'phoneInvalid';

  const budget = parseBudget(state.budget);
  if (!budget.ok) errors.budget = budget.error;

  if (clean(state.description).length > LIMITS.description) errors.description = 'textLong';

  for (const field of type?.fields ?? []) {
    const chosen = selected(field, state);
    if (field.required && chosen.length === 0) errors[`details.${field.key}`] = 'categoryRequired';
    if (field.otherKey) {
      const text = clean(state.others[field.otherKey] ?? '');
      const max = field.otherKey === 'featuresOther' ? LIMITS.featuresOther : LIMITS.other;
      if (chosen.includes(OTHER)) {
        if (!text) errors[`details.${field.otherKey}`] = 'otherRequired';
        else if (text.length > max) errors[`details.${field.otherKey}`] = 'textLong';
      }
    }
  }
  return errors;
}

export interface ProjectRequestPayload {
  clientRequestId: string;
  projectType: string;
  applicant: { fullName: string; phone: string };
  projectDetails: Record<string, string | string[]>;
  budget?: number;
  desiredDeliveryTime?: string;
  description?: string;
  website?: string;
}

/** Builds the API body. Only fields that belong to the selected project type are ever included. */
export function buildPayload(
  state: FormState,
  types: readonly ProjectTypeDef[],
  deliveryIds: readonly string[],
  clientRequestId: string,
): ProjectRequestPayload {
  const type = findType(state.projectType, types);
  if (!type) throw new Error('Unknown project type');

  const projectDetails: Record<string, string | string[]> = {};
  for (const field of type.fields) {
    const chosen = selected(field, state);
    if (chosen.length === 0) continue;
    projectDetails[field.key] = field.control === 'checkbox' ? chosen : chosen[0];
    if (field.otherKey && chosen.includes(OTHER)) projectDetails[field.otherKey] = clean(state.others[field.otherKey] ?? '');
  }

  const phone = normalizePhone(state.phone);
  if (!phone) throw new Error('Invalid phone');
  const budget = parseBudget(state.budget);
  const payload: ProjectRequestPayload = {
    clientRequestId,
    projectType: type.id,
    applicant: { fullName: clean(state.fullName), phone },
    projectDetails,
  };
  if (budget.ok && budget.value !== undefined) payload.budget = budget.value;
  if (deliveryIds.includes(state.deliveryTime)) payload.desiredDeliveryTime = state.deliveryTime;
  const description = clean(state.description);
  if (description) payload.description = description;
  if (state.website.trim()) payload.website = state.website; // honeypot: only bots fill it
  return payload;
}

/** Maps a backend error key (applicant.phone, projectDetails.category, ...) to a form error key. */
export function serverKeyToFormKey(key: string): string {
  if (key.startsWith('applicant.')) return key.slice('applicant.'.length);
  if (key.startsWith('projectDetails.')) return `details.${key.slice('projectDetails.'.length)}`;
  return key;
}
