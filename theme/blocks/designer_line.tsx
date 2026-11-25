import type { SectionContext, Translate } from 'ui-kit';
import { sectionProduct } from 'ui-kit';

// A product section's block: "By …", the product's designer or maker (the attribute named), in small capitals above
// the name. Nothing without it.
export const schema = {
  label: 'Designer',
  icon: 'user',
  fields: [
    { id: 'attribute', type: 'text', label: 'Attribute shown as "By …"', default: 'Designer', fill: true },
  ],
} as const;

type Props = { t: Translate; section?: SectionContext; attribute?: string };

const norm = (s: string | undefined) => String(s ?? '').trim().toLowerCase();

export default function DesignerLine({ t, section, attribute }: Props) {
  const item = sectionProduct(section);
  const name = norm(attribute);
  const a = item && name ? (item.attributes ?? []).find((x) => x && Array.isArray(x.values) && x.values.length && (norm(x.name) === name || norm(x.id) === name)) : undefined;
  if (!a || !t('showcase.by')) return null;
  return <p className="ps-by">{t('showcase.by', { name: a.values.join(', ') })}</p>;
}
