'use client';

import * as React from 'react';
import { en, type TranslationKey } from './locales/en';

/**
 * Content stored in MongoDB (courses and modules) carries all three languages
 * on the document itself. This is the shape the API returns.
 */
export interface LocalizedText {
  en: string;
}

/** Resolves stored content to the frontend's only supported language. */
export function localized(text: LocalizedText | string | undefined): string {
  if (!text) return '';
  if (typeof text === 'string') return text;
  return text.en || '';
}

interface I18nContextValue {
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  tc: (text: LocalizedText | string | undefined) => string;
}

const I18nContext = React.createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const t = React.useCallback(
    (key: TranslationKey, vars?: Record<string, string | number>) => {
      let value = en[key] ?? key;
      if (vars) {
        for (const [name, replacement] of Object.entries(vars)) {
          value = value.replace(new RegExp(`\\{${name}\\}`, 'g'), String(replacement));
        }
      }
      return value;
    },
    []
  );

  const tc = React.useCallback((text: LocalizedText | string | undefined) => localized(text), []);

  const value = React.useMemo(() => ({ t, tc }), [t, tc]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = React.useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used inside I18nProvider');
  return context;
}

/** Shorthand for components that only need the translate function. */
export function useT() {
  return useI18n().t;
}

export type { TranslationKey };
