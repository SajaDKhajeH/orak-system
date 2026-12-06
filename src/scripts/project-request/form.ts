// DOM wiring for the project-request form. All rules live in logic.ts; all network access lives in api.ts.
import { submitProjectRequest, type SubmitResult } from './api.ts';
import {
  buildPayload, formatBudgetInput, normalizeDigits, serverKeyToFormKey, validateForm,
  type ErrorCode, type FormErrors, type FormState,
} from './logic.ts';
import { OTHER, type SchemaType } from './schema.ts';

interface ClientConfig {
  endpoint: string;
  timeoutMs: number;
  deliveryIds: string[];
  types: (SchemaType & { label: string })[];
  copy: Record<string, any> & { errors: Record<string, string> };
}

const form = document.querySelector<HTMLFormElement>('#pr-form');
const configNode = document.querySelector('#pr-config');
if (form && configNode) init(form, JSON.parse(configNode.textContent ?? '{}') as ClientConfig);

function init(form: HTMLFormElement, config: ClientConfig) {
  const { copy, types } = config;
  const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
  const body = $<HTMLFieldSetElement>('#pr-body');
  const alertBox = $<HTMLElement>('#pr-alert');
  const status = $<HTMLElement>('#pr-status');
  const submit = $<HTMLButtonElement>('#pr-submit');
  const submitLabel = submit.querySelector<HTMLElement>('.pr-submit__label')!;
  const success = $<HTMLElement>('#pr-success');
  const budget = $<HTMLInputElement>('#pr-budget');
  const phone = $<HTMLInputElement>('#pr-phone');
  const typeFieldsets = Array.from(form.querySelectorAll<HTMLFieldSetElement>('fieldset[data-type]'));

  let activeType = '';
  let submitting = false;
  let attempted = false;
  let requestId = '';
  let requestSignature = '';

  const radios = (name: string) => Array.from(form.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`));
  const message = (code: ErrorCode | string) => copy.errors[code] ?? copy.errors.generic;

  // ---- reading the form --------------------------------------------------------------------------------------

  function readState(): FormState {
    const get = (name: string) => (form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null)?.value ?? '';
    const state: FormState = {
      projectType: activeType,
      fullName: get('fullName'),
      phone: get('phone'),
      budget: get('budget'),
      deliveryTime: get('deliveryTime'),
      description: get('description'),
      choices: {},
      others: {},
      website: get('website'),
    };
    // Only the active type's controls are read, so values from a type the user switched away from can never leak.
    const type = types.find((t) => t.id === activeType);
    for (const field of type?.fields ?? []) {
      const name = `${type!.id}.${field.key}`;
      if (field.control === 'select') state.choices[field.key] = get(name);
      else if (field.control === 'radio') state.choices[field.key] = radios(name).find((r) => r.checked)?.value ?? '';
      else state.choices[field.key] = radios(name).filter((r) => r.checked).map((r) => r.value);
      if (field.otherKey) state.others[field.otherKey] = get(`${type!.id}.${field.otherKey}`);
    }
    return state;
  }

  // ---- showing / clearing errors ------------------------------------------------------------------------------

  function controlsOf(errorEl: HTMLElement) {
    const container = errorEl.parentElement!;
    const own = container.classList.contains('pr-other');
    return Array.from(container.querySelectorAll<HTMLElement>('input, select, textarea')).filter((c) => own || !c.closest('.pr-other'));
  }

  function setError(errorEl: HTMLElement, text: string | null) {
    const controls = controlsOf(errorEl);
    errorEl.textContent = text ?? '';
    errorEl.hidden = !text;
    for (const control of controls) {
      const isChoice = control instanceof HTMLInputElement && (control.type === 'radio' || control.type === 'checkbox');
      if (text && !isChoice) control.setAttribute('aria-invalid', 'true');
      else control.removeAttribute('aria-invalid');
    }
    errorEl.parentElement?.classList.toggle('has-error', Boolean(text));
  }

  function errorElements() {
    return Array.from(form.querySelectorAll<HTMLElement>('.pr-error[data-error-for]'));
  }

  function inInactiveType(el: HTMLElement) {
    const scope = el.closest<HTMLElement>('[data-type]');
    return Boolean(scope && scope.dataset.type !== activeType);
  }

  function renderErrors(errors: FormErrors | Record<string, string>) {
    for (const el of errorElements()) {
      const key = el.dataset.errorFor!;
      if (inInactiveType(el)) { setError(el, null); continue; }
      const code = (errors as Record<string, string>)[key];
      setError(el, code ? message(code) : null);
    }
  }

  function focusFirstError() {
    const first = errorElements().find((el) => !el.hidden && !inInactiveType(el));
    const target = first && controlsOf(first)[0];
    target?.focus();
    target?.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  function showAlert(text: string | null) {
    alertBox.textContent = text ?? '';
    alertBox.classList.toggle('is-visible', Boolean(text));
  }

  const announce = (text: string) => { status.textContent = ''; requestAnimationFrame(() => { status.textContent = text; }); };

  // ---- dynamic sections --------------------------------------------------------------------------------------

  function resetFieldset(fieldset: HTMLElement) {
    fieldset.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea').forEach((control) => {
      if (control instanceof HTMLSelectElement) control.selectedIndex = 0;
      else if (control instanceof HTMLTextAreaElement) control.value = '';
      else control.checked = false;
    });
    fieldset.querySelectorAll<HTMLElement>('.pr-other').forEach((el) => { el.hidden = true; });
    fieldset.querySelectorAll<HTMLElement>('.pr-error').forEach((el) => setError(el, null));
  }

  /** Shows the "other" text box only while the "other" option is selected, and clears it otherwise. */
  function syncOthers(fieldset: HTMLElement) {
    fieldset.querySelectorAll<HTMLElement>('.pr-other').forEach((box) => {
      const group = box.parentElement!;
      const picked = Array.from(group.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input:checked, select'))
        .filter((c) => !c.closest('.pr-other')).map((c) => c.value);
      const open = picked.includes(OTHER);
      if (!open) { box.querySelector('textarea')!.value = ''; setError(box.querySelector<HTMLElement>('.pr-error')!, null); }
      box.hidden = !open;
    });
  }

  function syncType(announceChange: boolean) {
    const next = radios('projectType').find((r) => r.checked)?.value ?? '';
    const changed = next !== activeType;
    activeType = next;
    for (const fieldset of typeFieldsets) {
      const active = fieldset.dataset.type === activeType;
      if (!active) resetFieldset(fieldset); // drop the previous type's answers
      fieldset.hidden = !active;
      fieldset.disabled = !active;
      if (active) syncOthers(fieldset);
    }
    body.hidden = !activeType;
    body.disabled = !activeType;
    if (changed && activeType && announceChange) {
      const label = types.find((t) => t.id === activeType)?.label ?? '';
      announce(String(copy.fieldsShown).replace('{type}', label));
    }
    if (changed) requestId = ''; // a different request: never reuse the previous idempotency key
  }

  // ---- live behaviour ----------------------------------------------------------------------------------------

  form.addEventListener('change', (event) => {
    const target = event.target as HTMLElement;
    if (target instanceof HTMLInputElement && target.name === 'projectType') syncType(true);
    else if (target.closest('[data-type]')) syncOthers(target.closest<HTMLElement>('[data-type]')!);
    revalidateShown();
  });

  form.addEventListener('input', (event) => {
    if (event.target === budget) formatBudget();
    if (event.target === phone) phone.value = normalizeDigits(phone.value);
    revalidateShown();
  });

  // Errors already on screen follow the user's corrections; untouched fields stay quiet until submit or blur.
  function revalidateShown() {
    if (!activeType && !attempted) return;
    const errors = validateForm(readState(), types);
    for (const el of errorElements()) {
      if (el.hidden || inInactiveType(el)) continue;
      const code = errors[el.dataset.errorFor!];
      setError(el, code ? message(code) : null);
    }
    if (!errorElements().some((el) => !el.hidden)) showAlert(null);
  }

  form.addEventListener('focusout', (event) => {
    const target = event.target as HTMLInputElement;
    if (!['fullName', 'phone', 'budget'].includes(target.name) || !target.value.trim()) return;
    const key = target.name;
    const code = validateForm(readState(), types)[key];
    const el = form.querySelector<HTMLElement>(`.pr-error[data-error-for="${key}"]`);
    if (el && code) setError(el, message(code));
  });

  function formatBudget() {
    const raw = budget.value;
    const caret = budget.selectionStart ?? raw.length;
    const digitsBefore = normalizeDigits(raw.slice(0, caret)).replace(/[^0-9]/g, '').length;
    const formatted = formatBudgetInput(raw);
    if (formatted === raw) return;
    budget.value = formatted;
    let index = formatted.startsWith('-') && caret > 0 ? 1 : 0;
    for (let seen = 0; index < formatted.length && seen < digitsBefore; index++) if (/\d/.test(formatted[index])) seen++;
    budget.setSelectionRange(index, index);
  }

  // ---- submitting --------------------------------------------------------------------------------------------

  function newId() {
    if (crypto.randomUUID) return crypto.randomUUID();
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  }

  /**
   * The same id is reused while the content is unchanged, so retrying after a timeout cannot create a duplicate
   * (the API stores a request id once). Any edit starts a new request.
   */
  function idFor(state: FormState) {
    const signature = JSON.stringify(state);
    if (!requestId || signature !== requestSignature) { requestId = newId(); requestSignature = signature; }
    return requestId;
  }

  function setBusy(busy: boolean) {
    submitting = busy;
    form.setAttribute('aria-busy', String(busy));
    submit.setAttribute('aria-disabled', String(busy)); // stays focusable so keyboard users keep their place
    submit.classList.toggle('is-busy', busy);
    submitLabel.textContent = busy ? copy.submitting : copy.submit;
    announce(busy ? copy.submitting : '');
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submitting) return;
    attempted = true;

    const state = readState();
    const errors = validateForm(state, types);
    renderErrors(errors);
    if (Object.keys(errors).length > 0) {
      showAlert(copy.errors.summary);
      focusFirstError();
      return;
    }

    showAlert(null);
    setBusy(true);
    let result: SubmitResult;
    try {
      const payload = buildPayload(state, types, config.deliveryIds, idFor(state));
      result = await submitProjectRequest(payload, { endpoint: config.endpoint, timeoutMs: config.timeoutMs });
    } catch {
      result = { kind: 'invalid-response' };
    }
    setBusy(false);
    handleResult(result);
  });

  function handleResult(result: SubmitResult) {
    switch (result.kind) {
      case 'ok':
        form.reset();
        syncType(false);
        renderErrors({});
        showAlert(null);
        attempted = false;
        requestId = '';
        requestSignature = '';
        form.hidden = true;
        success.hidden = false;
        success.focus();
        success.scrollIntoView({ block: 'center', behavior: 'auto' });
        return;
      case 'validation': {
        const mapped: Record<string, string> = {};
        for (const key of Object.keys(result.fieldErrors)) mapped[serverKeyToFormKey(key)] = 'rejected';
        renderErrors(mapped);
        showAlert(copy.errors.summary);
        focusFirstError();
        return;
      }
      case 'network': return showAlert(copy.errors.network);
      case 'timeout': return showAlert(copy.errors.timeout);
      case 'rate-limited': return showAlert(copy.errors.rateLimited);
      case 'invalid-response': return showAlert(copy.errors.invalidResponse);
      default: return showAlert(copy.errors.generic);
    }
  }

  $<HTMLButtonElement>('#pr-another').addEventListener('click', () => {
    success.hidden = true;
    form.hidden = false;
    radios('projectType')[0]?.focus();
  });

  // ---- start-up ----------------------------------------------------------------------------------------------

  const preset = new URLSearchParams(location.search).get('type');
  const presetRadio = radios('projectType').find((r) => r.value === preset);
  if (presetRadio) presetRadio.checked = true;
  syncType(false);
  // Restoring a page from the back/forward cache can bring back answers of inactive types: normalise again.
  addEventListener('pageshow', () => syncType(false));
}
