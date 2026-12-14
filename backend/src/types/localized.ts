/**
 * Localized content.
 *
 * Stored content that is shown to users (course and module text) carries all
 * three supported languages in one document, so a translation can be added or
 * corrected without duplicating the record.
 *
 * `en` is required and is the fallback whenever a translation is missing.
 */
import { Schema } from 'mongoose';

export const LOCALES = ['en', 'ta', 'hi'] as const;
export type Locale = (typeof LOCALES)[number];

export interface ILocalizedText {
  en: string;
  ta?: string;
  hi?: string;
}

export interface IFlowNode {
  label: ILocalizedText;
  note?: ILocalizedText;
}

/** A small step-by-step diagram attached to a module. */
export interface IFlowChart {
  title?: ILocalizedText;
  /** 'vertical' reads as a top-down process, 'cycle' loops back to the start. */
  shape?: 'vertical' | 'cycle';
  nodes: IFlowNode[];
}

export const localizedTextSchema = new Schema<ILocalizedText>(
  {
    en: { type: String, required: true },
    ta: { type: String },
    hi: { type: String },
  },
  { _id: false }
);

export const flowChartSchema = new Schema<IFlowChart>(
  {
    title: { type: localizedTextSchema },
    shape: { type: String, enum: ['vertical', 'cycle'], default: 'vertical' },
    nodes: {
      type: [
        new Schema<IFlowNode>(
          {
            label: { type: localizedTextSchema, required: true },
            note: { type: localizedTextSchema },
          },
          { _id: false }
        ),
      ],
      default: [],
    },
  },
  { _id: false }
);

/** Picks the best available translation, falling back to English. */
export function pickLocale(text: ILocalizedText | undefined, locale: Locale): string {
  if (!text) return '';
  return text[locale] || text.en || '';
}
