import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { SectionHeader } from '../../nukhba/SectionHeader';
import { nukhbaBlockColors } from '../../../lib/nukhbaBlockColors';

interface CategoryItem {
  title?: string;
  text?: string;
  badge?: string;
  url?: string;
  image?: string;
}

export interface NukhbaCategoriesProps {
  data: {
    tag?: string;
    title?: string;
    link_text?: string;
    link_url?: string;
    items?: CategoryItem[];
    [key: string]: unknown;
  };
}

/** `nukhba-categories` home block: dark luxury category tiles. */
export const NukhbaCategories = memo(function NukhbaCategories({ data }: NukhbaCategoriesProps) {
  const items = data.items?.filter((i) => i.title) ?? [];
  if (!items.length) return null;

  return (
    <div className="nukhba-categories" {...nukhbaBlockColors(data, 'categories')}>
      <div className="container">
        <SectionHeader
          tag={data.tag}
          title={data.title}
          linkText={data.link_text}
          linkUrl={data.link_url}
        />
        <div className="nukhba-categories__grid">
          {items.map((item, i) => {
            const body = (
              <>
                {item.badge && <div className="nukhba-category__badge">{item.badge}</div>}
                <h3>{item.title}</h3>
                {item.text && <p>{item.text}</p>}
              </>
            );
            const style = item.image
              ? { backgroundImage: `linear-gradient(180deg, transparent 20%, rgba(15,23,42,.85)), url(${item.image})` }
              : undefined;
            return item.url ? (
              <Link key={i} to={item.url} className="nukhba-category" style={style}>
                {body}
              </Link>
            ) : (
              <div key={i} className="nukhba-category" style={style}>
                {body}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
});
