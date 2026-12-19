import { useTheme } from '@salla.sa/twilight-theme-engine/hooks/useTheme';
import { buildNukhbaCss, nukhbaFontHref, type NukhbaSettings } from '../../lib/nukhbaSettings';

/**
 * Applies the Nukhba merchant settings as CSS:
 * - `accent_color` → `--nukhba-accent`
 * - `font_family` → loads the Google font and sets `--font-main`
 * - `custom_colors_active` + heading/text/button/icon colors
 * The primary color comes from the store's own color (Salla `color` feature → `--color-primary`).
 */
export function NukhbaThemeVars() {
  const settings = useTheme().settings as NukhbaSettings | undefined;
  const fontHref = nukhbaFontHref(settings);
  return (
    <>
      {fontHref && (
        <>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link rel="stylesheet" href={fontHref} />
        </>
      )}
      <style>{buildNukhbaCss(settings)}</style>
    </>
  );
}
