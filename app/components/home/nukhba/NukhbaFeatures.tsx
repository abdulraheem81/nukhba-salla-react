import { memo } from 'react';
import { nukhbaBlockColors } from '../../../lib/nukhbaBlockColors';

interface FeatureItem {
  icon?: string;
  title?: string;
  text?: string;
}

export interface NukhbaFeaturesProps {
  data: { items?: FeatureItem[]; [key: string]: unknown };
}

/** `nukhba-features` home block: the value-proposition strip. */
export const NukhbaFeatures = memo(function NukhbaFeatures({ data }: NukhbaFeaturesProps) {
  const items = data.items?.filter((i) => i.title) ?? [];
  if (!items.length) return null;

  return (
    <div className="nukhba-features" {...nukhbaBlockColors(data, 'features')}>
      <div className="container nukhba-features__grid">
        {items.map((item, i) => (
          <div key={i} className="nukhba-feature">
            {item.icon && <div className="nukhba-feature__icon">{item.icon}</div>}
            <div>
              <h3>{item.title}</h3>
              {item.text && <p>{item.text}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});
