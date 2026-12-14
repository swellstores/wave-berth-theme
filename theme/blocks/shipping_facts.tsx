import type { SectionContext, Translate } from 'ui-kit';
import { Icon, sectionProduct } from 'ui-kit';

// A product section's block: what furniture shoppers ask next, from the product: when it ships (its lead time
// attribute and the selected variant's stock state in the store's words, with the merchant's note), how it is
// delivered (white-glove when its delivery attribute says so) and assembled. Nothing without any.
export const schema = {
  label: 'Delivery facts',
  icon: 'list',
  fields: [
    { id: 'lead_time_attribute', type: 'text', label: 'Lead time attribute', default: 'Lead time', fill: true },
    { id: 'in_stock_note', type: 'text', label: 'Note for products in stock', help: 'For example, your dispatch time.' },
    { id: 'backorder_note', type: 'text', label: 'Note for products made to order' },
    { id: 'delivery_attribute', type: 'text', label: 'Delivery attribute', default: 'Delivery', fill: true },
    { id: 'white_glove_word', type: 'text', label: 'Delivery value meaning white glove', default: 'white glove', fill: true },
    { id: 'white_glove_text', type: 'textarea', label: 'White-glove note', default: 'Delivered to the room of your choice, unpacked and placed, with the packaging taken away.', fill: true },
    { id: 'assembly_attribute', type: 'text', label: 'Assembly attribute', default: 'Assembly', fill: true },
  ],
} as const;

type Props = {
  t: Translate; section?: SectionContext; lead_time_attribute?: string; in_stock_note?: string; backorder_note?: string; delivery_attribute?: string;
  white_glove_word?: string; white_glove_text?: string; assembly_attribute?: string;
};

const norm = (s: string | undefined) => String(s ?? '').trim().toLowerCase();

export default function ShippingFacts(p: Props) {
  const { t } = p;
  const item = sectionProduct(p.section);
  if (!item) return null;
  const attrs = (item.attributes ?? []).filter((a) => a && Array.isArray(a.values) && a.values.length);
  const attr = (name: string | undefined) => (norm(name) ? attrs.find((a) => norm(a.name) === norm(name) || norm(a.id) === norm(name)) : undefined);
  const value = (a: { values: string[] } | undefined) => (a ? a.values.join(', ') : '');
  const stock = item.selected ? item.selected.stock : item.stock;
  const lead = attr(p.lead_time_attribute);
  const status = stock === 'in_stock' ? t('delivery.in_stock') : stock === 'backorder' ? t('delivery.made_to_order') : stock === 'preorder' ? t('product.preorder') : '';
  const leadText = lead ? t('delivery.ships', { time: value(lead) }) : '';
  const note = stock === 'backorder' ? p.backorder_note : stock === 'in_stock' || (stock === null && item.available) ? p.in_stock_note : '';
  const delivery = attr(p.delivery_attribute);
  const glove = !!delivery && !!norm(p.white_glove_word) && delivery.values.some((v) => norm(v).includes(norm(p.white_glove_word)));
  const assembly = attr(p.assembly_attribute);
  const facts = [
    status || leadText || note ? (
      <li key="lead">
        <Icon name={stock === 'backorder' || stock === 'preorder' ? 'clock' : 'truck'} size={18} />
        <span>
          {status ? <strong style={{ fontWeight: 600 }}>{status}</strong> : null}
          {status && leadText ? ' · ' : null}
          {leadText}
          {note ? <span className="ps-sub">{note}</span> : null}
        </span>
      </li>
    ) : null,
    glove && t('delivery.white_glove') ? (
      <li key="glove">
        <Icon name="box" size={18} />
        <span><strong style={{ fontWeight: 600 }}>{t('delivery.white_glove')}</strong>{p.white_glove_text ? <span className="ps-sub">{p.white_glove_text}</span> : null}</span>
      </li>
    ) : delivery ? (
      <li key="delivery"><Icon name="truck" size={18} /><span>{`${delivery.name}: ${value(delivery)}`}</span></li>
    ) : null,
    assembly && t('delivery.assembly') ? <li key="assembly"><Icon name="ruler" size={18} /><span>{t('delivery.assembly', { value: value(assembly) })}</span></li> : null,
  ].filter(Boolean);
  return facts.length ? <ul className="ps-facts">{facts}</ul> : null;
}
