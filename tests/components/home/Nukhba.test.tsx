import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, fireEvent, act } from '@testing-library/react';
import {
  NukhbaHero,
  NukhbaFeatures,
  NukhbaCategories,
  NukhbaStory,
  NukhbaFaq,
} from '../../../app/components/home/nukhba';
import { AnnouncementBar } from '../../../app/components/nukhba/AnnouncementBar';
import { NukhbaThemeVars } from '../../../app/components/nukhba/NukhbaThemeVars';

vi.mock('@salla.sa/twilight-theme-engine/common', () => ({
  Link: ({ to, children, className }: { to: string; children?: React.ReactNode; className?: string }) => (
    <a href={to} className={className}>
      {children}
    </a>
  ),
}));

const settings: Record<string, unknown> = {};
vi.mock('@salla.sa/twilight-theme-engine/hooks/useTheme', () => ({
  useTheme: () => ({ settings }),
}));

describe('Nukhba home blocks', () => {
  it('hero renders title, buttons and a countdown that ticks on the client', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-30T23:59:59'));
    const { container, getByText } = render(
      <NukhbaHero
        data={{
          title: 'عنوان',
          primary_btn_text: 'تسوق',
          primary_btn_url: '/products',
          countdown_label: 'ينتهي خلال',
          sale_end: '2026-12-31T23:59:59',
        }}
      />
    );
    expect(getByText('عنوان').tagName).toBe('H1');
    expect(getByText('تسوق').getAttribute('href')).toBe('/products');
    const values = () =>
      Array.from(container.querySelectorAll('.nukhba-countdown__unit span')).map((s) => s.textContent);
    expect(values()).toEqual(['01', '00', '00', '00']);
    act(() => vi.advanceTimersByTime(1000));
    expect(values()).toEqual(['00', '23', '59', '59']);
    vi.useRealTimers();
  });

  it('hero shows the optional note under the countdown', () => {
    const { container } = render(
      <NukhbaHero data={{ title: 'x', sale_end: '2026-12-31T23:59:59', countdown_note: 'خصم حتى 40%' }} />
    );
    expect(container.querySelector('.nukhba-hero__flash-note')?.textContent).toBe('خصم حتى 40%');
  });

  it('hero hides the countdown when switched off or the date is invalid', () => {
    const off = render(<NukhbaHero data={{ title: 'x', show_countdown: false, sale_end: '2026-12-31' }} />);
    expect(off.container.querySelector('.nukhba-countdown')).toBeNull();
    const bad = render(<NukhbaHero data={{ title: 'x', sale_end: 'not a date' }} />);
    expect(bad.container.querySelector('.nukhba-countdown')).toBeNull();
  });

  it('features, categories and story render their collections; empty renders nothing', () => {
    const f = render(<NukhbaFeatures data={{ items: [{ icon: '✦', title: 'جودة', text: 'نص' }] }} />);
    expect(f.container.querySelectorAll('.nukhba-feature')).toHaveLength(1);
    expect(render(<NukhbaFeatures data={{ items: [] }} />).container.innerHTML).toBe('');

    const c = render(
      <NukhbaCategories data={{ title: 'تصنيفات', items: [{ title: 'ساعات', url: '/c', badge: 'جديد' }, { title: 'بدون رابط' }] }} />
    );
    expect(c.container.querySelectorAll('a.nukhba-category')).toHaveLength(1);
    expect(c.container.querySelectorAll('div.nukhba-category')).toHaveLength(1);

    const s = render(<NukhbaStory data={{ title: 'قصة', stats: [{ value: '4.9', label: 'تقييم' }] }} />);
    expect(s.container.querySelector('.nukhba-stat strong')?.textContent).toBe('4.9');
  });

  it('faq opens one item at a time', () => {
    const { container } = render(
      <NukhbaFaq data={{ items: [{ question: 'س1', answer: 'ج1' }, { question: 'س2', answer: 'ج2' }] }} />
    );
    const buttons = container.querySelectorAll('button');
    const answers = container.querySelectorAll<HTMLElement>('.nukhba-faq__answer');
    expect(answers[0].hidden && answers[1].hidden).toBe(true);
    fireEvent.click(buttons[0]);
    expect(answers[0].hidden).toBe(false);
    fireEvent.click(buttons[1]);
    expect(answers[0].hidden).toBe(true);
    expect(answers[1].hidden).toBe(false);
  });
});

describe('Nukhba layout pieces', () => {
  it('announcement bar shows text and closes', () => {
    Object.assign(settings, { announcement_active: true, announcement_text: 'شحن مجاني', announcement_badge: 'جديد' });
    const { container, getByText } = render(<AnnouncementBar />);
    expect(getByText('شحن مجاني')).toBeTruthy();
    fireEvent.click(container.querySelector('button')!);
    expect(container.innerHTML).toBe('');
  });

  it('announcement bar is hidden when disabled', () => {
    Object.assign(settings, { announcement_active: false, announcement_text: 'x' });
    expect(render(<AnnouncementBar />).container.innerHTML).toBe('');
  });

  it('accent color is exposed and invalid values fall back', () => {
    settings.accent_color = '#112233';
    expect(render(<NukhbaThemeVars />).container.textContent).toContain('--nukhba-accent:#112233');
    settings.accent_color = 'red;}body{display:none';
    expect(render(<NukhbaThemeVars />).container.textContent).toContain('--nukhba-accent:#C8A96A');
  });
});

describe('Nukhba promo banner', () => {
  it('shows built-in artwork when there is no image, and the chosen tone', async () => {
    const { NukhbaBanner } = await import('../../../app/components/home/nukhba');
    const { container, getByText } = render(
      <NukhbaBanner
        data={{ title: 'المعاطف', btn_text: 'تسوق', btn_url: '/products', art: [{ value: 'dress' }], tone: 'light' }}
      />
    );
    expect(getByText('المعاطف').tagName).toBe('H2');
    expect(container.querySelector('.nukhba-banner__card--light')).not.toBeNull();
    expect(container.querySelector('svg.nukhba-banner__art')).not.toBeNull();
  });

  it('falls back to dark tone and coat art for unknown values; renders nothing when empty', async () => {
    const { NukhbaBanner } = await import('../../../app/components/home/nukhba');
    const { container } = render(<NukhbaBanner data={{ title: 'x', tone: 'neon', art: 'rocket' }} />);
    expect(container.querySelector('.nukhba-banner__card--dark')).not.toBeNull();
    expect(container.querySelectorAll('svg.nukhba-banner__art path')).toHaveLength(4);
    expect(render(<NukhbaBanner data={{}} />).container.innerHTML).toBe('');
  });
});

describe('Nukhba custom HTML block', () => {
  it('renders the HTML in a sandboxed frame without same-origin access', async () => {
    const { NukhbaHtml } = await import('../../../app/components/home/nukhba');
    const { container, getByText } = render(
      <NukhbaHtml data={{ title: 'دليل المقاسات', html: '<table><tr><td>S</td></tr></table>' }} />
    );
    expect(getByText('دليل المقاسات')).toBeTruthy();
    const frame = container.querySelector('iframe')!;
    const sandbox = frame.getAttribute('sandbox')!;
    expect(sandbox).toContain('allow-scripts');
    expect(sandbox).not.toContain('allow-same-origin');
    expect(frame.getAttribute('srcdoc')).toContain('<td>S</td>');
  });

  it('uses the fixed height when auto height is off, clamped to a safe range', async () => {
    const { NukhbaHtml } = await import('../../../app/components/home/nukhba');
    const fixed = render(<NukhbaHtml data={{ html: '<p>x</p>', auto_height: false, height: 250 }} />);
    expect(fixed.container.querySelector('iframe')!.style.height).toBe('250px');
    expect(fixed.container.querySelector('iframe')!.getAttribute('srcdoc')).not.toContain('nukhbaHtmlHeight');
    const huge = render(<NukhbaHtml data={{ html: '<p>x</p>', auto_height: false, height: 99999 }} />);
    expect(huge.container.querySelector('iframe')!.style.height).toBe('4000px');
  });

  it('grows to the height its own frame reports, and ignores other senders', async () => {
    const { NukhbaHtml } = await import('../../../app/components/home/nukhba');
    const { container } = render(<NukhbaHtml data={{ html: '<p>x</p>' }} />);
    const frame = container.querySelector('iframe')!;
    act(() => {
      window.dispatchEvent(new MessageEvent('message', { data: { nukhbaHtmlHeight: 900 }, source: window }));
    });
    expect(frame.style.height).toBe('400px');
    act(() => {
      window.dispatchEvent(
        new MessageEvent('message', { data: { nukhbaHtmlHeight: 640 }, source: frame.contentWindow })
      );
    });
    expect(frame.style.height).toBe('640px');
  });

  it('renders nothing when the HTML is empty', async () => {
    const { NukhbaHtml } = await import('../../../app/components/home/nukhba');
    expect(render(<NukhbaHtml data={{ html: '   ' }} />).container.innerHTML).toBe('');
  });
});
