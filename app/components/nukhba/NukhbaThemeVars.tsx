import { useTheme } from '@salla.sa/twilight-theme-engine/hooks/useTheme';
import type { NukhbaSettings } from '../../lib/nukhbaSettings';

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

/**
 * Exposes the `accent_color` merchant setting as `--nukhba-accent`.
 * The primary color comes from the store's own color (Salla `color` feature → `--color-primary`).
 */
export function NukhbaThemeVars() {
  const settings = useTheme().settings as NukhbaSettings | undefined;
  const raw = String(settings?.accent_color ?? '').trim();
  const accent = HEX.test(raw) ? raw : '#C8A96A';
  return <style>{`:root{--nukhba-accent:${accent}}`}</style>;
}
