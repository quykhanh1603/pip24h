import { decideCta, type ComplianceRule } from '../src/lib/compliance';
import { LOCALES, VERTICALS, type Vertical } from '../src/config/site';

/** Partner destination URLs by broker and market. Only from signed, official partner programmes. */
export type Partners = Record<string, Partial<Record<Vertical, string>>>;

export interface GoTarget {
  lang: string;
  vertical: Vertical;
  broker: string;
}

const GO_PATH = new RegExp(`^/go/(${LOCALES.join('|')})/(${VERTICALS.join('|')})/([a-z0-9-]+)/?$`);

/** Reads /go/<lang>/<market>/<broker>/. Anything else is not a partner link. */
export function parseGoPath(pathname: string): GoTarget | null {
  const m = GO_PATH.exec(pathname);
  if (!m) return null;
  return { lang: m[1]!, vertical: m[2] as Vertical, broker: m[3]! };
}

/** A slot opens only when the rules allow this country AND a partner URL exists. */
export function slotIsOpen(
  target: GoTarget,
  country: string | null,
  now: Date,
  rules: readonly ComplianceRule[],
  partners: Partners,
): boolean {
  if (!partners[target.broker]?.[target.vertical]) return false;
  return decideCta({ country, vertical: target.vertical, broker: target.broker, now }, rules).open;
}

/**
 * Where a /go/ link leads. The country is checked again here, so a copied link
 * cannot reach the partner from a country where promotion is not allowed.
 * Returns null for paths that are not partner links.
 */
export function resolveGo(
  pathname: string,
  country: string | null,
  now: Date,
  rules: readonly ComplianceRule[],
  partners: Partners,
): string | null {
  const target = parseGoPath(pathname);
  if (!target) return null;
  if (slotIsOpen(target, country, now, rules, partners)) return partners[target.broker]![target.vertical]!;
  return `/${target.lang}/reviews/${target.broker}/?cta=unavailable`;
}

/** The parts of an HTMLRewriter element that fillSlot uses, so it can be tested outside Workers. */
export interface SlotElement {
  getAttribute(name: string): string | null;
  setAttribute(name: string, value: string): unknown;
  setInnerContent(content: string, options?: { html?: boolean }): unknown;
}

/**
 * Opens one [data-cta] slot when the rules allow it, otherwise leaves it closed.
 * The slot's attributes are re-validated through parseGoPath, so a tampered slot stays closed.
 */
export function fillSlot(
  el: SlotElement,
  country: string | null,
  now: Date,
  rules: readonly ComplianceRule[],
  partners: Partners,
): boolean {
  const target = parseGoPath(
    `/go/${el.getAttribute('data-lang')}/${el.getAttribute('data-vertical')}/${el.getAttribute('data-broker')}/`,
  );
  if (!target || !slotIsOpen(target, country, now, rules, partners)) return false;
  const label = el.getAttribute('data-label') ?? '';
  const disclosure = el.getAttribute('data-disclosure') ?? '';
  el.setInnerContent(openSlotHtml({ ...target, label, disclosure }), { html: true });
  el.setAttribute('data-cta-state', 'open');
  return true;
}

const HTML_ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => HTML_ESCAPES[c]!);

/** Inner HTML of an open slot. The link goes through /go/ so the country is checked again on click. */
export function openSlotHtml(slot: GoTarget & { label: string; disclosure: string }): string {
  const href = `/go/${slot.lang}/${slot.vertical}/${slot.broker}/`;
  return (
    `<a class="cta-open" href="${escapeHtml(href)}" rel="sponsored nofollow noopener" target="_blank">${escapeHtml(slot.label)}</a>` +
    `<p class="cta-disclosure">${escapeHtml(slot.disclosure)}</p>`
  );
}
