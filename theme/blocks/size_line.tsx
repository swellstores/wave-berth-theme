import { Fragment } from 'react';
import type { SectionContext } from 'ui-kit';
import { sectionProduct } from 'ui-kit';

// A product section's block: the size on one line, "Width 220 cm · Depth 95 cm · Height 82 cm", from the dimension
// attributes named. Nothing without any.
export const schema = {
  label: 'Size line',
  icon: 'text',
  fields: [
    { id: 'names', type: 'text', label: 'Attributes in the size line', help: 'Separate names with commas.', default: 'Width, Depth, Height', fill: true },
  ],
} as const;

type Props = { section?: SectionContext; names?: string };

const norm = (s: string | undefined) => String(s ?? '').trim().toLowerCase();

export default function SizeLine({ section, names }: Props) {
  const item = sectionProduct(section);
  if (!item) return null;
  const attrs = (item.attributes ?? []).filter((a) => a && Array.isArray(a.values) && a.values.length);
  const size = String(names ?? '').split(',').map(norm).filter(Boolean)
    .map((n) => attrs.find((a) => norm(a.name) === n || norm(a.id) === n))
    .filter((a): a is (typeof attrs)[number] => !!a);
  if (!size.length) return null;
  return <p className="ps-size">{size.map((a, i) => <Fragment key={a.id}>{`${i ? ' · ' : ''}${a.name} `}<bdi>{a.values.join(', ')}</bdi></Fragment>)}</p>;
}
