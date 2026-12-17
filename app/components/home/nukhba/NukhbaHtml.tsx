import { memo, useEffect, useRef, useState } from 'react';
import { SectionHeader } from '../../nukhba/SectionHeader';

export interface NukhbaHtmlProps {
  data: {
    tag?: string;
    title?: string;
    html?: string;
    height?: number | string;
    auto_height?: boolean;
    [key: string]: unknown;
  };
}

const MIN_HEIGHT = 80;
const MAX_HEIGHT = 4000;

/** Reports the document height to the theme so the frame can grow to fit. */
const RESIZE_SCRIPT = `<script>(function(){function s(){parent.postMessage({nukhbaHtmlHeight:Math.ceil(document.documentElement.scrollHeight)},'*')}addEventListener('load',s);new ResizeObserver(s).observe(document.documentElement)})()</script>`;

function clampHeight(raw: unknown, fallback: number): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) return fallback;
  return Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, Math.round(n)));
}

/** Wraps the merchant's HTML in a full document that follows the page direction. */
export function buildDocument(html: string, dir: string, autoHeight: boolean): string {
  return `<!doctype html><html dir="${dir === 'ltr' ? 'ltr' : 'rtl'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif}</style></head><body>${html}${autoHeight ? RESIZE_SCRIPT : ''}</body></html>`;
}

/**
 * `nukhba-html` home block: merchant-authored HTML in a sandboxed frame.
 * The frame has scripts but no same-origin access, so the HTML cannot touch
 * the store page, its cookies or the visitor's session, and its CSS cannot
 * leak into the theme.
 */
export const NukhbaHtml = memo(function NukhbaHtml({ data }: NukhbaHtmlProps) {
  const html = String(data.html ?? '').trim();
  const autoHeight = data.auto_height !== false;
  const fixed = clampHeight(data.height, 400);
  const [height, setHeight] = useState(fixed);
  const [dir, setDir] = useState('rtl');
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    setDir(document.documentElement.dir || 'rtl');
  }, []);

  useEffect(() => {
    setHeight(fixed);
    if (!autoHeight) return;
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow) return;
      const h = (event.data as { nukhbaHtmlHeight?: unknown } | null)?.nukhbaHtmlHeight;
      if (typeof h === 'number') setHeight(clampHeight(h, fixed));
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [autoHeight, fixed]);

  if (!html) return null;

  return (
    <div className="nukhba-html">
      <div className="container">
        <SectionHeader tag={data.tag} title={data.title} center />
        <iframe
          ref={frame}
          className="nukhba-html__frame"
          title={data.title || 'HTML'}
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
          srcDoc={buildDocument(html, dir, autoHeight)}
          style={{ height }}
          loading="lazy"
        />
      </div>
    </div>
  );
});
