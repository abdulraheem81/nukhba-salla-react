import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { nukhbaBlockColors } from '../../../lib/nukhbaBlockColors';

interface StatItem {
  value?: string;
  label?: string;
}

export interface NukhbaStoryProps {
  data: {
    tag?: string;
    title?: string;
    text?: string;
    btn_text?: string;
    btn_url?: string;
    stats?: StatItem[];
    [key: string]: unknown;
  };
}

/** `nukhba-story` home block: brand story with a stats panel on a dark band. */
export const NukhbaStory = memo(function NukhbaStory({ data }: NukhbaStoryProps) {
  const stats = data.stats?.filter((s) => s.value) ?? [];
  if (!data.title && !stats.length) return null;

  return (
    <div className="nukhba-story" {...nukhbaBlockColors(data, 'story')}>
      <div className="container nukhba-story__grid">
        <div>
          {data.tag && <span className="nukhba-section-tag">{data.tag}</span>}
          {data.title && <h2 className="nukhba-story__title">{data.title}</h2>}
          {data.text && <p className="nukhba-story__text">{data.text}</p>}
          {data.btn_text && data.btn_url && (
            <Link to={data.btn_url} className="nukhba-btn nukhba-btn--accent">
              {data.btn_text}
            </Link>
          )}
        </div>
        {stats.length > 0 && (
          <div className="nukhba-story__stats">
            {stats.map((s, i) => (
              <div key={i} className="nukhba-stat">
                <strong>{s.value}</strong>
                {s.label && <span>{s.label}</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
});
