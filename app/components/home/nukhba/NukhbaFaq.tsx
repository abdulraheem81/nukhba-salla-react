import { memo, useState } from 'react';
import { SectionHeader } from '../../nukhba/SectionHeader';
import { nukhbaBlockColors } from '../../../lib/nukhbaBlockColors';

interface FaqItem {
  question?: string;
  answer?: string;
}

export interface NukhbaFaqProps {
  data: { tag?: string; title?: string; items?: FaqItem[]; [key: string]: unknown };
}

/** `nukhba-faq` home block: one-open-at-a-time accordion. */
export const NukhbaFaq = memo(function NukhbaFaq({ data }: NukhbaFaqProps) {
  const [open, setOpen] = useState<number | null>(null);
  const items = data.items?.filter((i) => i.question) ?? [];
  if (!items.length) return null;

  return (
    <div className="nukhba-faq" {...nukhbaBlockColors(data, 'faq')}>
      <div className="container nukhba-faq__container">
        <SectionHeader tag={data.tag} title={data.title} center />
        <div className="nukhba-faq__list">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className={`nukhba-faq__item${isOpen ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="nukhba-faq__question"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span>{item.question}</span>
                  <span className="nukhba-faq__icon" aria-hidden="true">+</span>
                </button>
                <div className="nukhba-faq__answer" hidden={!isOpen}>
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
});
