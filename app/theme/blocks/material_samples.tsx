import type { ProductList, SectionContext, Translate } from 'ui-kit';
import { quickAddable, sectionProduct, SwatchDot } from 'ui-kit';

// A product section's block: free or paid material samples, the product's own sample variants (one per material: a
// variant with the sample value), else sample products named after its materials (its swatched option values and
// material attributes), each with its own add-to-cart form. Nothing without any.
export const schema = {
  label: 'Material samples',
  icon: 'package',
  fields: [
    { id: 'sample_word', type: 'text', label: 'Option value that means a sample', default: 'Sample', fill: true },
    { id: 'material_names', type: 'text', label: 'Options and attributes that name materials', default: 'Material, Fabric, Finish, Colour, Color', fill: true },
    { id: 'samples', type: 'product_list', label: 'Sample products', help: 'Named after their material.', max: 24, default: { from: 'collection', collection: 'samples', limit: 24 } },
    { id: 'note', type: 'text', label: 'Note under the samples' },
  ],
} as const;

type Props = { t: Translate; section?: SectionContext; sample_word?: string; material_names?: string; samples?: ProductList | null; note?: string };

const norm = (s: string | undefined) => String(s ?? '').trim().toLowerCase();
const list = (csv: string | undefined) => String(csv ?? '').split(',').map(norm).filter(Boolean);
const isFree = (m: { amount: number } | null | undefined) => !!m && typeof m.amount === 'number' && m.amount === 0;

export default function MaterialSamples(p: Props) {
  const { t } = p;
  const item = sectionProduct(p.section);
  if (!item || !t('samples.title')) return null;
  const attrs = (item.attributes ?? []).filter((a) => a && Array.isArray(a.values) && a.values.length);
  const options = Array.isArray(item.options) ? item.options : [];
  const word = norm(p.sample_word);
  const sampleOpt = word ? options.find((o) => (o.choices ?? []).some((c) => norm(c.name) === word)) : undefined;
  const sampleChoice = sampleOpt?.choices.find((c) => norm(c.name) === word);
  const materialNames = list(p.material_names);
  const others = options.filter((o) => o.variant && o !== sampleOpt);
  const material = others.find((o) => (o.choices ?? []).some((c) => c.swatch)) ?? others.find((o) => materialNames.includes(norm(o.name)));
  const variants = Array.isArray(item.variants) ? item.variants : [];
  const variantSamples = sampleChoice && material ? material.choices.flatMap((c) => {
    const v = variants.find((x) => x.available && x.option_ids.includes(c.id) && x.option_ids.includes(sampleChoice.id));
    return v ? [{ key: v.id, name: c.name, swatch: c.swatch ?? null, variant: v.id, price: v.price }] : [];
  }) : [];
  const materialWords = [
    ...(material?.choices ?? []).map((c) => norm(c.name)),
    ...attrs.filter((a) => materialNames.includes(norm(a.name))).flatMap((a) => a.values.map(norm)),
  ].filter((w) => w.length > 1);
  const swatchOf = (name: string) => material?.choices.find((c) => norm(name).includes(norm(c.name)))?.swatch ?? null;
  const productSamples = variantSamples.length ? [] : (p.samples?.items ?? []).filter((s) => s && s.id !== item.id && quickAddable(s) && materialWords.some((w) => norm(s.name).includes(w))).slice(0, 8);
  if (!variantSamples.length && !productSamples.length) return null;
  return (
    <div className="ps-box">
      <p className="ps-label">{t('samples.title')}</p>
      <ul className="ps-samples">
        {variantSamples.map((s) => (
          <li key={s.key} className="ps-sample">
            <SwatchDot swatch={s.swatch} />
            <span>{s.name}</span>
            <span className="ps-free">{isFree(s.price) ? t('samples.free') : s.price?.formatted}</span>
            <form method="post" action="/cart/add" data-site-form="cart-add">
              <input type="hidden" name="product_id" value={item.id} />
              <input type="hidden" name="variant_id" value={s.variant} />
              <input type="hidden" name="quantity" value="1" />
              <button type="submit" className="uk-button uk-button--secondary" aria-label={t('samples.order_named', { name: s.name }) || undefined}>{t('samples.order')}</button>
            </form>
          </li>
        ))}
        {productSamples.map((s) => (
          <li key={s.id} className="ps-sample">
            <SwatchDot swatch={swatchOf(s.name)} />
            <a href={s.url} style={{ color: 'inherit', textUnderlineOffset: 3 }}>{s.name}</a>
            <span className="ps-free">{isFree(s.price) ? t('samples.free') : s.price?.formatted}</span>
            <form method="post" action="/cart/add" data-site-form="cart-add">
              <input type="hidden" name="product_id" value={s.id} />
              <input type="hidden" name="quantity" value="1" />
              <button type="submit" className="uk-button uk-button--secondary" aria-label={t('samples.order_named', { name: s.name }) || undefined}>{t('samples.order')}</button>
            </form>
          </li>
        ))}
      </ul>
      {p.note ? <p className="ps-note">{p.note}</p> : null}
    </div>
  );
}
