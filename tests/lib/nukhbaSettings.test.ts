import { describe, expect, it } from 'vitest';
import { buildNukhbaCss, nukhbaFontHref } from '../../app/lib/nukhbaSettings';
import { nukhbaBlockColors } from '../../app/lib/nukhbaBlockColors';

describe('nukhba settings css', () => {
  it('keeps defaults when nothing is customised', () => {
    const css = buildNukhbaCss({ font_family: 'store', custom_colors_active: false, heading_color: '#ff0000' });
    expect(css).toBe(':root{--nukhba-accent:#C8A96A}');
    expect(nukhbaFontHref({ font_family: 'store' })).toBeUndefined();
  });

  it('applies the chosen font', () => {
    expect(buildNukhbaCss({ font_family: 'ibm-plex-sans-arabic' })).toContain("--font-main:'IBM Plex Sans Arabic'");
    expect(nukhbaFontHref({ font_family: 'ibm-plex-sans-arabic' })).toContain('family=IBM+Plex+Sans+Arabic');
  });

  it('applies text colors only when enabled and valid', () => {
    const css = buildNukhbaCss({
      custom_colors_active: true,
      heading_color: '#112233',
      text_color: '#445566',
      button_text_color: 'red;}body{display:none',
    });
    expect(css).toContain('--nukhba-heading:#112233');
    expect(css).toContain('body{color:#445566}');
    expect(css).not.toContain('display:none');
  });

  it('applies button background and icon colors', () => {
    const css = buildNukhbaCss({ custom_colors_active: true, button_bg_color: '#123456', icon_color: '#abcdef' });
    expect(css).toContain('--nukhba-btn-bg:#123456');
    expect(css).toContain('.s-button-primary');
    expect(css).toContain('--mbb-muted:#abcdef');
    expect(css).toContain('.s-user-menu-login-btn svg');
  });

  it('applies background colors only when enabled', () => {
    expect(buildNukhbaCss({ custom_bg_active: false, header_bg_color: '#111111' })).not.toContain('#111111');
    const css = buildNukhbaCss({ custom_bg_active: true, header_bg_color: '#111111', menu_icon_bg_color: '#222222' });
    expect(css).toContain('.site-header__bar,.site-header__bar.is-scrolled,.site-header__topnav{background-color:#111111');
    expect(css).toContain('.mobile-bottom-bar__item.is-active{background:#222222');
  });

  it('turns block color fields into --nb-* variables only when enabled', () => {
    expect(nukhbaBlockColors({ title_color: '#111111' }, 'hero')).toEqual({});
    const props = nukhbaBlockColors({ custom_colors: true, title_color: '#111111', bg_color: 'bad' }, 'hero');
    expect(props['data-nb-colors']).toBe('');
    expect(props.style).toMatchObject({ '--nb-title': '#111111', '--nb-bg': '#FFFFFF', '--nb-btn-text': '#FFFFFF' });
  });

    expect(css).toContain('background-color:#FFFDF8');
    expect(css).toContain('--mbb-muted:#333333');
    expect(css.indexOf('--nukhba-heading:#222222')).toBeLessThan(css.indexOf('--nukhba-heading:#444444'));
  });


  it('main primary color replaces the store color, detailed settings still win', () => {
    expect(buildNukhbaCss({ main_colors_active: false, main_primary_color: '#111111' })).not.toContain('#111111');
    const css = buildNukhbaCss({
      main_colors_active: true,
      main_primary_color: '#1E3A8A',
      custom_colors_active: true,
      button_text_color: '#FFEE00',
    });
    expect(css).toContain('--color-primary:#1E3A8A !important');
    expect(css).toContain('--color-primary-reverse:#FFFFFF !important');
    expect(css).toContain('--mbb-muted:#1E3A8A');
    expect(css.indexOf('--color-primary-reverse:#FFFFFF')).toBeLessThan(css.indexOf('--color-primary-reverse:#FFEE00'));
  });
});
