/** Nukhba merchant settings declared in twilight.json (not part of the engine's ThemeSettings type). */
export interface NukhbaSettings {
  accent_color?: string;
  announcement_active?: boolean;
  announcement_text?: string;
  announcement_badge?: string;
  font_family?: string;
  main_colors_active?: boolean;
  main_primary_color?: string;
  custom_colors_active?: boolean;
  heading_color?: string;
  text_color?: string;
  button_text_color?: string;
  button_bg_color?: string;
  icon_color?: string;
  custom_bg_active?: boolean;
  menu_icon_bg_color?: string;
  header_bg_color?: string;
  announcement_bg_color?: string;
  page_bg_color?: string;
  section_bg_color?: string;
  footer_bg_color?: string;
}

/** Google Fonts offered in the `font_family` setting. `store` keeps the font chosen in the Salla dashboard. */
export const NUKHBA_FONTS: Record<string, string> = {
  cairo: 'Cairo',
  tajawal: 'Tajawal',
  'ibm-plex-sans-arabic': 'IBM Plex Sans Arabic',
  almarai: 'Almarai',
  'noto-kufi-arabic': 'Noto Kufi Arabic',
};

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

/** Returns the value if it is a hex color, otherwise undefined. */
export function hexOrUndefined(value: unknown): string | undefined {
  const raw = String(value ?? '').trim();
  return HEX.test(raw) ? raw : undefined;
}

/** Resolves the dropdown value (a string, or `[{ value }]` in older payloads) to a font family name. */
export function resolveNukhbaFont(value: unknown): string | undefined {
  const v = Array.isArray(value) ? (value[0] as { value?: unknown } | undefined)?.value : value;
  return NUKHBA_FONTS[String(v ?? '')];
}

/** White or near-black, whichever reads better on the given hex background. */
export function readableOn(hex: string): string {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.replace(/./g, (c) => c + c);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const luminance = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  return luminance > 0.4 ? '#0F172A' : '#FFFFFF';
}

/** CSS that colors Salla's own buttons (add to cart, checkout, login…). Without `text`, their text keeps the theme's. */
function buttonRules(bg: string, text?: string): string {
  const color = text ? `;color:${text} !important` : '';
  return (
    `.s-button-primary,.btn--primary,button.btn--primary,.account-sheet__login,` +
    `salla-add-product-button .s-button-btn,salla-add-product-button .s-button-element,` +
    `.s-add-product-toast__button--primary,` +
    // Engine pages (404, empty states…) paint their buttons with an inline `var(--color-primary)` style.
    `a[style*="background-color:var(--color-primary)"],button[style*="background-color:var(--color-primary)"]` +
    `{background-color:${bg} !important;border-color:${bg} !important${color}}` +
    `.s-button-primary-outline{color:${bg} !important;border-color:${bg} !important}`
  );
}

/** CSS that colors the header, login, cart and bottom-bar icons. */
function iconRules(icon: string): string {
  return (
    `.mobile-bottom-bar{--mbb-muted:${icon} !important}.header-action:not(:hover){color:${icon} !important}` +
    // Login (user menu) and cart icons carry their own fill/color from Twilight.
    `.site-header .s-user-menu-login-btn,.site-header .s-cart-summary-wrapper{color:${icon} !important}` +
    `.site-header .s-user-menu-login-btn svg,.site-header .s-cart-summary-wrapper svg{fill:${icon} !important}` +
    // Section icons: slider / carousel arrows (icon-only buttons) and the testimonial quote mark.
    // Nukhba block icons (features, FAQ) already follow --nukhba-icon; rating stars stay gold.
    `main .s-block button:has(> svg:only-child){color:${icon} !important}` +
    `.testimonial-card__quote{color:${icon} !important}`
  );
}

/** Builds the CSS that applies the merchant's font and color settings. */
export function buildNukhbaCss(settings: NukhbaSettings | undefined): string {
  const accent = hexOrUndefined(settings?.accent_color) ?? '#C8A96A';
  const root = [`--nukhba-accent:${accent}`];
  const rules: string[] = [];

  // Main primary color: replaces the store color (Salla sets --color-primary* inline on <html>,
  // so these need !important). Everything that follows the store color follows it: buttons,
  // headings, the bottom-bar pill, engine buttons. Icons follow it too. Detailed settings below win.
  if (settings?.main_colors_active) {
    const primary = hexOrUndefined(settings.main_primary_color ?? '#1E3A8A');
    if (primary) {
      root.push(
        `--color-primary:${primary} !important`,
        `--color-primary-dark:color-mix(in srgb,${primary} 85%,#000) !important`,
        `--color-primary-light:color-mix(in srgb,${primary} 85%,#fff) !important`,
        `--color-primary-reverse:${readableOn(primary)} !important`,
        `--nukhba-icon:${primary}`
      );
      rules.push(iconRules(primary));
    }
  }

  const font = resolveNukhbaFont(settings?.font_family);
  if (font) {
    const stack = `'${font}',sans-serif`;
    rules.push(`[dir]{--font-main:${stack} !important}`);
    rules.push(`body,button,input,select,textarea{font-family:var(--font-main)}`);
  }

  if (settings?.custom_colors_active) {
    // Fallbacks match the defaults declared in twilight.json (used until the merchant edits a field).
    const heading = hexOrUndefined(settings.heading_color ?? '#0F172A');
    const text = hexOrUndefined(settings.text_color ?? '#475569');
    const buttonText = hexOrUndefined(settings.button_text_color ?? '#FFFFFF');
    if (heading) root.push(`--nukhba-heading:${heading}`);
    if (text) {
      root.push(`--nukhba-ink-muted:${text}`);
      rules.push(`body{color:${text}}`);
    }
    if (buttonText) {
      root.push(`--color-primary-reverse:${buttonText} !important`, `--nukhba-btn-text:${buttonText}`);
    }

    const buttonBg = hexOrUndefined(settings.button_bg_color ?? '#0F172A');
    if (buttonBg) {
      root.push(`--nukhba-btn-bg:${buttonBg}`);
      rules.push(buttonRules(buttonBg));
    }

    const icon = hexOrUndefined(settings.icon_color ?? '#334155');
    if (icon) {
      root.push(`--nukhba-icon:${icon}`);
      rules.push(iconRules(icon));
    }
  }

  if (settings?.custom_bg_active) {
    // Fallbacks match the defaults declared in twilight.json.
    const bg = (value: unknown, fallback: string) => hexOrUndefined(value ?? fallback);
    const menuIcon = bg(settings.menu_icon_bg_color, '#0F172A');
    const header = bg(settings.header_bg_color, '#1D1F1F');
    const announcement = bg(settings.announcement_bg_color, '#0F172A');
    const page = bg(settings.page_bg_color, '#FFFFFF');
    const section = bg(settings.section_bg_color, '#F9FAFB');
    const footer = bg(settings.footer_bg_color, '#0E0F0F');
    if (menuIcon) {
      rules.push(
        `.mobile-bottom-bar__item.is-active{background:${menuIcon} !important;color:${readableOn(menuIcon)} !important}` +
          `.header-action:hover{background-color:color-mix(in srgb,${menuIcon} 15%,transparent) !important}` +
          `.nukhba-feature__icon{background:color-mix(in srgb,${menuIcon} 16%,transparent) !important}`
      );
    }
    if (header) {
      rules.push(
        `.site-header__bar,.site-header__bar.is-scrolled,.site-header__topnav{background-color:${header} !important}`
      );
    }
    if (announcement) rules.push(`.nukhba-announcement{background:${announcement} !important}`);
    if (page) rules.push(`body,.app-inner{background-color:${page} !important}`);
    if (section) rules.push(`.s-block--full-bg{background-color:${section} !important}`);
    if (footer) {
      rules.push(
        `.store-footer,.store-footer__inner,.store-footer__bottom{background-color:${footer} !important}`
      );
    }
  }

  return `:root{${root.join(';')}}${rules.join('')}`;
}

/** Google Fonts stylesheet URL for the chosen font, if any. */
export function nukhbaFontHref(settings: NukhbaSettings | undefined): string | undefined {
  const font = resolveNukhbaFont(settings?.font_family);
  if (!font) return undefined;
  return `https://fonts.googleapis.com/css2?family=${font.replace(/ /g, '+')}:wght@400;500;700;800&display=swap`;
}
