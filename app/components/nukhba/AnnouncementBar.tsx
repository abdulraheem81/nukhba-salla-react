import { useState } from 'react';
import { useTheme } from '@salla.sa/twilight-theme-engine/hooks/useTheme';
import type { NukhbaSettings } from '../../lib/nukhbaSettings';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';

/**
 * Nukhba top announcement bar, rendered in the `header:start` slot.
 * Controlled by the `announcement_active` / `announcement_text` /
 * `announcement_badge` merchant settings in twilight.json.
 */
export function AnnouncementBar() {
  const settings = useTheme().settings as NukhbaSettings | undefined;
  const { t } = useTranslation();
  const [closed, setClosed] = useState(false);

  const active = settings?.announcement_active ?? true;
  const text = String(settings?.announcement_text ?? '').trim();
  const badge = String(settings?.announcement_badge ?? '').trim();

  if (!active || !text || closed) return null;

  return (
    <div className="nukhba-announcement" role="region" aria-label={t('nukhba.announcement', 'Announcement')}>
      <div className="container nukhba-announcement__inner">
        {badge && <span className="nukhba-announcement__badge">{badge}</span>}
        <p className="nukhba-announcement__text">{text}</p>
        <button
          type="button"
          className="nukhba-announcement__close"
          aria-label={t('nukhba.close', 'Close')}
          onClick={() => setClosed(true)}
        >
          ×
        </button>
      </div>
    </div>
  );
}
