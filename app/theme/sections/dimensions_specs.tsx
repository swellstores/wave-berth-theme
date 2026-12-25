import type { ProductData, Translate } from 'ui-kit';
import { Container, Image, sectionColours } from 'ui-kit';

// A product's dimensions and specifications, from the store: its dimension attributes (the merchant names which:
// width, depth, height, seat height…) as one table, every other visible attribute as a second, the items of a bundle
// or set, and its dimension drawing beside them: the first of its photos whose description (alt text) mentions the
// drawing word, e.g. a photo described "Dimensions". Nothing shows for a product without any of these.
export const schema = {
  label: 'Dimensions and specifications',
  icon: 'ruler',
  fields: [
    { id: 'product', type: 'product', label: 'Product', default: 'current' },
    { id: 'dimension_names', type: 'text', label: 'Dimension attributes', help: 'Separate names with commas, in the order to show them.', default: 'Width, Depth, Height, Seat height, Seat depth, Arm height, Diameter, Length, Weight', fill: true },
    { id: 'hidden_names', type: 'text', label: 'Attributes left out of the specifications', help: 'Separate names with commas.', default: 'Designer, Lead time, Delivery, Assembly', fill: true },
    { id: 'drawing_word', type: 'text', label: 'Word in the description of the dimension drawing photo', default: 'dimension', fill: true },
    { id: 'show_specs', type: 'select', label: 'Specifications', options: ['show', 'hide'], default: 'show' },
    { id: 'note', type: 'text', label: 'Note under the tables', help: 'For example, measurements are approximate.' },
    { id: 'tone', type: 'select', label: 'Background', options: ['muted', 'page'], default: 'muted' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

type Props = {
  t: Translate; product?: ProductData | null; dimension_names?: string; hidden_names?: string; drawing_word?: string; show_specs?: string; note?: string; tone?: string;
  background_colour?: string; text_colour?: string;
};

export const styles = `
& .ds{padding:var(--uk-section-sm) 0;scroll-margin-top:96px}
& .ds--muted{background:var(--uk-color-muted-bg)}
& .ds-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(32px,5vw,80px);align-items:start}
& .ds-grid--solo{grid-template-columns:minmax(0,1fr)}
& .ds-drawing{margin:0;padding:var(--uk-space-5);border-radius:var(--uk-radius-image,var(--uk-radius-md));background:var(--uk-color-surface)}
& .ds-drawing img{width:100%;height:auto;object-fit:contain;background:transparent}
& .ds-tables{display:grid;gap:var(--uk-space-7)}
& .ds-grid--solo .ds-tables{grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:var(--uk-space-6) clamp(32px,5vw,80px)}
& .ds-table{width:100%;border-collapse:collapse;font-size:var(--uk-text-sm)}
& .ds-table caption{margin:0 0 var(--uk-space-3);font-family:var(--uk-font-heading);font-size:var(--uk-heading-sm);text-align:start;color:var(--uk-color-heading)}
& .ds-table th,& .ds-table td{padding:13px 0;border-bottom:1px solid var(--uk-color-line);text-align:start;vertical-align:top}
& .ds-table th{width:44%;padding-inline-end:var(--uk-space-4);font-weight:400;color:var(--uk-color-text-muted)}
& .ds-table td{font-weight:500;color:var(--uk-color-ink);font-variant-numeric:tabular-nums}
& .ds-table tr:first-child th,& .ds-table tr:first-child td{border-top:1px solid var(--uk-color-line-strong)}
& .ds-set{margin:0;padding:0;list-style:none;display:grid;gap:8px;font-size:var(--uk-text-sm)}
& .ds-note{margin:var(--uk-space-5) 0 0;font-size:var(--uk-text-xs);color:var(--uk-color-text-muted)}
@media (max-width:900px){& .ds-grid{grid-template-columns:minmax(0,1fr)}& .ds-drawing{padding:var(--uk-space-4)}}
`;

const norm = (s: string | undefined) => String(s ?? '').trim().toLowerCase();
const list = (csv: string | undefined) => String(csv ?? '').split(',').map(norm).filter(Boolean);
type Attr = ProductData['attributes'][number];

// One table: a caption and a row per attribute (its name, then its values).
function Table({ caption, rows, cols }: { caption: string; rows: Attr[]; cols: { name: string; value: string } }) {
  return (
    <table className="ds-table">
      {caption ? <caption>{caption}</caption> : null}
      <thead className="uk-visually-hidden"><tr><th scope="col">{cols.name}</th><th scope="col">{cols.value}</th></tr></thead>
      <tbody>
        {rows.map((a) => <tr key={a.id}><th scope="row">{a.name}</th><td><bdi>{a.values.join(', ')}</bdi></td></tr>)}
      </tbody>
    </table>
  );
}

export default function DimensionsSpecs(p: Props) {
  const { t } = p;
  const item = p.product && typeof p.product === 'object' ? p.product : null;
  if (!item) return null;
  const attrs = (Array.isArray(item.attributes) ? item.attributes : []).filter((a) => a && Array.isArray(a.values) && a.values.length);
  const order = list(p.dimension_names);
  const hidden = list(p.hidden_names);
  const isDim = (a: Attr) => order.includes(norm(a.name)) || order.includes(norm(a.id));
  const dims = attrs.filter(isDim).sort((a, b) => Math.max(order.indexOf(norm(a.name)), order.indexOf(norm(a.id))) - Math.max(order.indexOf(norm(b.name)), order.indexOf(norm(b.id))));
  const specs = p.show_specs === 'hide' ? [] : attrs.filter((a) => !isDim(a) && !hidden.includes(norm(a.name)) && !hidden.includes(norm(a.id)));
  const word = norm(p.drawing_word);
  const drawing = word ? (item.images ?? []).find((ph) => ph && norm(ph.alt).includes(word)) : undefined;
  const set = Array.isArray(item.bundle) ? item.bundle : [];
  if (!dims.length && !specs.length && !drawing && !set.length) return null;
  const cols = { name: t('dimensions.col_name'), value: t('dimensions.col_value') };
  return (
    <section className={`ds${p.tone === 'page' ? '' : ' ds--muted'}`} id="dimensions" style={{ ...sectionColours(p) }}>
      <Container>
        <div className={drawing ? 'ds-grid' : 'ds-grid ds-grid--solo'}>
          {drawing ? (
            <figure className="ds-drawing">
              <Image image={drawing} alt={drawing.alt || t('dimensions.drawing')} sizes="(max-width: 900px) 100vw, 45vw" />
            </figure>
          ) : null}
          <div className="ds-tables">
            {dims.length ? <Table caption={t('dimensions.title')} rows={dims} cols={cols} /> : null}
            {specs.length ? <Table caption={t('dimensions.specs')} rows={specs} cols={cols} /> : null}
            {set.length && t('product.bundle') ? (
              <div>
                <h2 className="uk-heading uk-heading--sm" style={{ margin: '0 0 var(--uk-space-3)' }}>{t('product.bundle')}</h2>
                <ul className="ds-set">
                  {set.map((b, i) => <li key={i}>{`${b.quantity} × `}{b.url ? <a href={b.url} style={{ color: 'inherit', textUnderlineOffset: 3 }}>{b.name}</a> : b.name}</li>)}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
        {p.note ? <p className="ds-note">{p.note}</p> : null}
      </Container>
    </section>
  );
}
