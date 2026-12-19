import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { Countdown } from '../../nukhba/Countdown';
import { nukhbaBlockColors } from '../../../lib/nukhbaBlockColors';

export interface NukhbaHeroProps {
  data: {
    eyebrow?: string;
    title?: string;
    subtitle?: string;
    primary_btn_text?: string;
    primary_btn_url?: string;
    secondary_btn_text?: string;
    secondary_btn_url?: string;
    show_countdown?: boolean;
    countdown_label?: string;
    sale_end?: string;
    countdown_note?: string;
    [key: string]: unknown;
  };
}

/** `nukhba-hero` home block: headline, two buttons and a flash-sale countdown card. */
export const NukhbaHero = memo(function NukhbaHero({ data }: NukhbaHeroProps) {
  const showCountdown = data.show_countdown !== false && !!data.sale_end;

  return (
    <div className="nukhba-hero" {...nukhbaBlockColors(data, 'hero')}>
      <div className="container nukhba-hero__grid">
        <div className="nukhba-hero__content">
          {data.eyebrow && <span className="nukhba-hero__eyebrow">{data.eyebrow}</span>}
          {data.title && <h1 className="nukhba-hero__title">{data.title}</h1>}
          {data.subtitle && <p className="nukhba-hero__subtitle">{data.subtitle}</p>}
          <div className="nukhba-hero__cta">
            {data.primary_btn_text && data.primary_btn_url && (
              <Link to={data.primary_btn_url} className="nukhba-btn nukhba-btn--primary">
                {data.primary_btn_text}
              </Link>
            )}
            {data.secondary_btn_text && data.secondary_btn_url && (
              <Link to={data.secondary_btn_url} className="nukhba-btn nukhba-btn--outline">
                {data.secondary_btn_text}
              </Link>
            )}
          </div>
        </div>

        {showCountdown && (
          <div className="nukhba-hero__visual">
            <div className="nukhba-glass-card">
              {data.countdown_label && (
                <span className="nukhba-hero__flash-label">{data.countdown_label}</span>
              )}
              <Countdown end={data.sale_end as string} />
              {data.countdown_note && (
                <p className="nukhba-hero__flash-note">{data.countdown_note}</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
});
