import { Link } from '@salla.sa/twilight-theme-engine/common';

export interface SectionHeaderProps {
  tag?: string;
  title?: string;
  linkText?: string;
  linkUrl?: string;
  center?: boolean;
}

export function SectionHeader({ tag, title, linkText, linkUrl, center }: SectionHeaderProps) {
  if (!tag && !title) return null;
  return (
    <div className={`nukhba-section-header${center ? ' nukhba-section-header--center' : ''}`}>
      <div>
        {tag && <span className="nukhba-section-tag">{tag}</span>}
        {title && <h2 className="nukhba-section-title">{title}</h2>}
      </div>
      {!center && linkText && linkUrl && (
        <Link to={linkUrl} className="nukhba-view-all">
          {linkText}
        </Link>
      )}
    </div>
  );
}
