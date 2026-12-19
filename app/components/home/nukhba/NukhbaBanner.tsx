import { memo } from 'react';
import { Image, Link } from '@salla.sa/twilight-theme-engine/common';
import { nukhbaBlockColors } from '../../../lib/nukhbaBlockColors';

/** Built-in fashion artwork, shown when the merchant has not uploaded a banner image. */
const ART: Record<string, { paths: string[]; fill: string; stroke: string }> = {
  coat: {
    paths: ['M8 3l-5 3 1 15h16l1-15-5-3-4 5-4-5z', 'M12 8v13', 'M9 13h1', 'M9 16h1'],
    fill: '#C9B48D',
    stroke: '#4A3B22',
  },
  dress: {
    paths: ['M9 2h6l-1 4 2 3-1 2 4 11H5l4-11-1-2 2-3-1-4z'],
    fill: '#E7C9CF',
    stroke: '#6B2E3A',
  },
  kids: {
    paths: ['M9 3a3 3 0 0 0 6 0l5 3 1 6-3 1v8H6v-8l-3-1 1-6 5-3z'],
    fill: '#9FC7C0',
    stroke: '#245650',
  },
  bag: {
    paths: ['M5 8h14l-1 13H6L5 8z', 'M9 8V6a3 3 0 0 1 6 0v2'],
    fill: '#D9C29A',
    stroke: '#5C4520',
  },
};

/** A dropdown value arrives as a string or as `[{ value }]`. */
function pick(raw: unknown, allowed: string[], fallback: string): string {
  const first = Array.isArray(raw) ? raw[0] : raw;
  const value = typeof first === 'string' ? first : (first as { value?: string } | undefined)?.value;
  return value && allowed.includes(value) ? value : fallback;
}

export interface NukhbaBannerProps {
  data: {
    image?: string;
    tag?: string;
    title?: string;
    text?: string;
    btn_text?: string;
    btn_url?: string;
    art?: unknown;
    tone?: unknown;
    [key: string]: unknown;
  };
}

/** `nukhba-banner` home block: a promo banner with an image (or built-in artwork) beside the copy. */
export const NukhbaBanner = memo(function NukhbaBanner({ data }: NukhbaBannerProps) {
  if (!data.title && !data.image) return null;

  const tone = pick(data.tone, ['dark', 'light'], 'dark');
  const art = ART[pick(data.art, Object.keys(ART), 'coat')];

  return (
    <div className="nukhba-banner" {...nukhbaBlockColors(data, 'banner')}>
      <div className="container">
        <div className={`nukhba-banner__card nukhba-banner__card--${tone}`}>
          <div className="nukhba-banner__content">
            {data.tag && <span className="nukhba-banner__tag">{data.tag}</span>}
            {data.title && <h2 className="nukhba-banner__title">{data.title}</h2>}
            {data.text && <p className="nukhba-banner__text">{data.text}</p>}
            {data.btn_text && data.btn_url && (
              <Link
                to={data.btn_url}
                className={`nukhba-btn ${tone === 'dark' ? 'nukhba-btn--accent' : 'nukhba-btn--primary'}`}
              >
                {data.btn_text}
              </Link>
            )}
          </div>
          <div className="nukhba-banner__media">
            {data.image ? (
              <Image src={data.image} alt={data.title ?? ''} className="nukhba-banner__image" width={640} height={420} />
            ) : (
              <svg
                className="nukhba-banner__art"
                viewBox="0 0 24 24"
                aria-hidden="true"
                fill={art.fill}
                stroke={art.stroke}
                strokeWidth={0.5}
                strokeLinejoin="round"
              >
                {art.paths.map((d) => (
                  <path key={d} d={d} />
                ))}
              </svg>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});
