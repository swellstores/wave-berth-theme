import type { SectionContext, SiteInfo, Translate } from 'ui-kit';
import { Icon, RichText, safeUrl, sectionProduct } from 'ui-kit';

// A product section's block: folded notes, the product's description (open), delivery and returns (the merchant's
// words for every product and a link to the store's refund policy), then the merchant's own notes. Nothing without
// any. A note with only a title or only a text is a plain line, as there is nothing to open.
export const schema = {
  label: 'Notes',
  icon: 'list',
  fields: [
    { id: 'delivery_returns', type: 'textarea', label: 'Delivery and returns notes', help: 'Shown on every product.' },
    {
      id: 'details', type: 'list', label: 'More notes on every product', help: 'Put product facts in the product\'s description or attributes.', max: 4,
      item: [
        { id: 'title', type: 'text', label: 'Title' },
        { id: 'body', type: 'textarea', label: 'Text' },
      ],
      default: [],
    },
  ],
} as const;

type Props = { t: Translate; site?: SiteInfo; section?: SectionContext; delivery_returns?: string; details?: { title?: string; body?: string }[] };

export default function ProductNotes({ t, site, section, delivery_returns, details }: Props) {
  const item = sectionProduct(section);
  const refund = { href: safeUrl((site?.store.policies ?? []).find((x) => x.id === 'refund')?.url) };
  const returnsText = String(delivery_returns ?? '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
  const notes = (details ?? []).filter((d) => d && (d.title || d.body));
  const description = !!item?.description.length && !!t('showcase.details');
  const returns = (returnsText.length > 0 || !!refund.href) && !!t('showcase.delivery_returns');
  if (!description && !returns && !notes.length) return null;
  return (
    <div className="ps-notes">
      {description && item ? (
        <details className="uk-disclosure" open>
          <summary>{t('showcase.details')}<Icon name="chevron" size={18} /></summary>
          <div><RichText value={item.description} /></div>
        </details>
      ) : null}
      {returns ? (
        <details className="uk-disclosure">
          <summary>{t('showcase.delivery_returns')}<Icon name="chevron" size={18} /></summary>
          <div>
            {returnsText.map((x, i) => <p key={i}>{x}</p>)}
            {refund.href && t('service.returns_link') ? <p><a href={refund.href} style={{ color: 'var(--uk-color-ink)', textUnderlineOffset: 3 }}>{t('service.returns_link')}</a></p> : null}
          </div>
        </details>
      ) : null}
      {notes.map((d, i) => {
        const body = String(d.body ?? '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean).map((x, j) => <p key={j}>{x}</p>);
        return d.title && body.length ? (
          <details key={i} className="uk-disclosure">
            <summary>{d.title}<Icon name="chevron" size={18} /></summary>
            <div>{body}</div>
          </details>
        ) : <div key={i} className="ps-line">{d.title ? <strong>{d.title}</strong> : body}</div>;
      })}
    </div>
  );
}
