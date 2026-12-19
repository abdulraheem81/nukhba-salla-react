import type { CSSProperties } from 'react';

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

/** Defaults for each block's `*_color` fields; must match twilight.json (used until the merchant edits a field). */
export const NUKHBA_BLOCK_COLOR_DEFAULTS = {
  hero: { bg: '#FFFFFF', tag: '#8A7549', title: '#0F172A', text: '#64748B', btn_bg: '#0F172A', btn_text: '#FFFFFF', card_bg: '#FFFFFF', counter_bg: '#0F172A', counter_text: '#C8A96A' },
  features: { bg: '#FFFFFF', icon_bg: '#F6F0E4', icon: '#8A7549', title: '#0F172A', text: '#64748B' },
  categories: { bg: '#FFFFFF', tag: '#8A7549', title: '#0F172A', card_bg: '#0F172A', card_text: '#FFFFFF', badge_bg: '#C8A96A', badge_text: '#0F172A' },
  story: { bg: '#0F172A', tag: '#C8A96A', title: '#FFFFFF', text: '#CBD5E1', btn_bg: '#C8A96A', btn_text: '#0F172A', stat_bg: '#1E293B', stat: '#C8A96A' },
  banner: { bg: '#0F172A', tag: '#C8A96A', title: '#FFFFFF', text: '#CBD5E1', btn_bg: '#C8A96A', btn_text: '#0F172A' },
  faq: { bg: '#FAFAFA', tag: '#8A7549', title: '#0F172A', card_bg: '#FFFFFF', question: '#0F172A', text: '#64748B', icon: '#8A7549' },
} as const;

export type NukhbaColorBlock = keyof typeof NUKHBA_BLOCK_COLOR_DEFAULTS;

export interface NukhbaBlockColorProps {
  style?: CSSProperties;
  'data-nb-colors'?: '';
}

/**
 * Per-block colors for the Nukhba home blocks.
 *
 * When the block's `custom_colors` switch is on, each of the block's
 * `<name>_color` fields (or its default) becomes an inline `--nb-<name>`
 * variable on the block root (`btn_text_color` → `--nb-btn-text`), and the root gets
 * `data-nb-colors`, which turns on the rules in `nukhba.scss` that read them.
 */
export function nukhbaBlockColors(
  data: Record<string, unknown> | undefined,
  block: NukhbaColorBlock
): NukhbaBlockColorProps {
  if (!data?.custom_colors) return {};
  const style: Record<string, string> = {};
  for (const [name, fallback] of Object.entries(NUKHBA_BLOCK_COLOR_DEFAULTS[block])) {
    const raw = String(data[`${name}_color`] ?? '').trim();
    style[`--nb-${name.replace(/_/g, '-')}`] = HEX.test(raw) ? raw : fallback;
  }
  return { style: style as CSSProperties, 'data-nb-colors': '' };
}
