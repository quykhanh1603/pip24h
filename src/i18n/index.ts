import en from './en.json';
import { BRAND, LOCALES, type Locale } from '../config/site';

export type MessageKey = keyof typeof en;

/** Adding a language: create <lang>.json with every key of en.json, then register it here. */
const messages: Record<Locale, Record<MessageKey, string>> = { en };

/**
 * Translate a key. {brand} is always available, so no text hard-codes the brand name.
 * A missing key or variable throws, so the build fails instead of shipping a gap.
 */
export function t(lang: Locale, key: MessageKey, vars: Record<string, string> = {}): string {
  const template = messages[lang]?.[key];
  if (template === undefined) throw new Error(`Missing translation "${key}" for "${lang}"`);
  const all: Record<string, string> = { brand: BRAND, ...vars };
  return template.replace(/\{(\w+)\}/g, (_, name: string) => {
    const value = all[name];
    if (value === undefined) throw new Error(`Missing variable "${name}" in "${key}"`);
    return value;
  });
}

export const isLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);
