import { useId } from 'react';
import type { ReactElement } from 'react';
import type { ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import {
  AppEmbed, Breadcrumbs, Container, Icon, Image, Price, ProductForm, QuickAdd, quickAddable, RichText, safeUrl, SellList, SwatchDot, telHref,
} from 'ui-kit';

// A product page for furniture, decor and lighting, all from the store: large photos (each opens full size), the trail,
// the designer or maker (an attribute), the name, a one-line size (the dimension attributes), the buy box (price,
// options, with material and color values as swatch tiles, purchase options, add-ons from the product's cross-sells,
// quantity), then what furniture shoppers ask next: when it ships (the product's lead time attribute and its stock
// state), how it is delivered (white-glove when its delivery attribute says so) and assembled, how to pay over time
// (only the merchant's own words or an installed payment app's widget; never invented), free or paid material samples
// (a sample variant of the product, or sample products named after its materials), pieces that complete the room (its
// up-sells), who to ask for help (the store's phone and email), and folded notes (description, delivery and returns,
// the merchant's own). On a phone the photos swipe and a buy bar follows the shopper once the buy box has scrolled away.
// The details column sticks below a sticky header (ui-kit's --uk-header-sticky).
export const schema = {
  label: 'Product showcase',
  icon: 'product',
  fields: [
    { id: 'product', type: 'product', label: 'Product', default: 'current' },
    { id: 'gallery', type: 'select', label: 'Photos (wide screens)', options: ['grid', 'stack', 'thumbnails'], default: 'grid', fill: true },
    { id: 'show_quantity', type: 'select', label: 'Quantity box', options: ['show', 'hide'], default: 'show' },
    { id: 'purchase_default', type: 'select', label: 'Purchase option chosen first', options: ['one_time', 'subscribe'], default: 'one_time' },
    { id: 'addons', type: 'product_list', label: "Add-on tick boxes (the product's cross-sells)", max: 2, default: { from: 'cross_sells', limit: 2 } },
    { id: 'pairs', type: 'product_list', label: "Completes the room (the product's up-sells)", max: 4, default: { from: 'up_sells', limit: 3 } },
    { id: 'designer_attribute', type: 'text', label: 'Attribute shown as "By …" above the name', default: 'Designer', fill: true },
    { id: 'dimension_names', type: 'text', label: 'Attributes in the size line (comma-separated)', default: 'Width, Depth, Height', fill: true },
    { id: 'lead_time_attribute', type: 'text', label: 'Lead time attribute', default: 'Lead time', fill: true },
    { id: 'in_stock_note', type: 'text', label: 'Note for products in stock (e.g. your dispatch time)' },
    { id: 'backorder_note', type: 'text', label: 'Note for products made to order' },
    { id: 'delivery_attribute', type: 'text', label: 'Delivery attribute', default: 'Delivery', fill: true },
    { id: 'white_glove_word', type: 'text', label: 'Delivery value meaning white glove', default: 'white glove', fill: true },
    { id: 'white_glove_text', type: 'textarea', label: 'White-glove note', default: 'Delivered to the room of your choice, unpacked and placed, with the packaging taken away.', fill: true },
    { id: 'assembly_attribute', type: 'text', label: 'Assembly attribute', default: 'Assembly', fill: true },
    { id: 'financing_text', type: 'text', label: 'Pay over time: your words (shown only when set)' },
    { id: 'financing_link_label', type: 'text', label: 'Pay over time: link label' },
    { id: 'financing_href', type: 'url', label: 'Pay over time: link' },
    { id: 'financing_app', type: 'text', label: "Pay over time: payment app's id (its widget)" },
    { id: 'financing_block', type: 'text', label: "Pay over time: the app's widget name" },
    { id: 'sample_word', type: 'text', label: 'Option value that means a sample', default: 'Sample', fill: true },
    { id: 'material_names', type: 'text', label: 'Options and attributes that name materials', default: 'Material, Fabric, Finish, Colour, Color', fill: true },
    { id: 'samples', type: 'product_list', label: 'Sample products (named after their material)', max: 24, default: { from: 'collection', collection: 'samples', limit: 24 } },
    { id: 'samples_note', type: 'text', label: 'Note under the samples' },
    { id: 'show_help', type: 'select', label: 'Help line (store phone and email)', options: ['show', 'hide'], default: 'show', fill: true },
    { id: 'delivery_returns', type: 'textarea', label: 'Delivery and returns notes (every product)' },
    {
      id: 'details', type: 'list', label: 'More notes on every product (put product facts in its description or attributes)', max: 4,
      item: [
        { id: 'title', type: 'text', label: 'Title' },
        { id: 'body', type: 'textarea', label: 'Text' },
      ],
      default: [],
    },
    { id: 'sticky_bar', type: 'select', label: 'Buy bar on phones', options: ['show', 'hide'], default: 'show', fill: true },
  ],
  blocks: { types: ['text'], max: 4 },
} as const;

type Props = {
  blocks?: ReactElement[]; // core text blocks, under the buy box
  t: Translate; site?: SiteInfo; product?: ProductData | null; gallery?: string; show_quantity?: string; purchase_default?: string; addons?: ProductList | null; pairs?: ProductList | null;
  designer_attribute?: string; dimension_names?: string; lead_time_attribute?: string; in_stock_note?: string; backorder_note?: string; delivery_attribute?: string;
  white_glove_word?: string; white_glove_text?: string; assembly_attribute?: string; financing_text?: string; financing_link_label?: string; financing_href?: string;
  financing_app?: string; financing_block?: string; sample_word?: string; material_names?: string; samples?: ProductList | null; samples_note?: string; show_help?: string;
  delivery_returns?: string; details?: { title?: string; body?: string }[]; sticky_bar?: string;
};

export const styles = `
& .ps{padding:var(--uk-space-6) 0 var(--uk-space-8)}
& .ps-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(340px,1fr);gap:clamp(32px,5vw,80px);align-items:start}
& .ps-gallery{position:relative;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--uk-space-3);margin:0;padding:0;list-style:none}
& .ps-gallery>li:first-child,& .ps-gallery>li:last-child:nth-child(even){grid-column:1/-1}
& .ps-gallery>li:last-child:nth-child(even) .ps-photo{aspect-ratio:16/9}
& .ps-gallery--stack{grid-template-columns:minmax(0,1fr)}
& .ps-photo{position:relative;display:block;overflow:hidden;border-radius:var(--uk-radius-image,var(--uk-radius-md));background:var(--uk-color-tile);aspect-ratio:1/1;cursor:zoom-in}
& .ps-gallery>li:first-child .ps-photo{aspect-ratio:4/3}
& .ps-gallery--stack .ps-photo{aspect-ratio:auto}
& .ps-photo img{width:100%;height:100%;object-fit:cover}
& .ps-gallery--stack .ps-photo img{height:auto}
& .ps-thumbs{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:var(--uk-space-2);margin:var(--uk-space-3) 0 0;padding:0;list-style:none}
& .ps-thumbs a{display:block;overflow:hidden;aspect-ratio:1/1;border-radius:var(--uk-radius-sm);background:var(--uk-color-tile);box-shadow:inset 0 0 0 1px var(--uk-color-line)}
& .ps-thumbs a[aria-current]{box-shadow:0 0 0 2px var(--uk-color-ink)}
& .ps-thumbs img{width:100%;height:100%;object-fit:cover}
& .ps-empty{display:grid;place-items:center;aspect-ratio:4/3;border-radius:var(--uk-radius-image,var(--uk-radius-md));background:var(--uk-color-tile);color:var(--uk-color-text-subtle)}
& .ps-info{position:sticky;top:calc(var(--uk-header-sticky, 0px) + 19px);display:grid;gap:var(--uk-space-5)}
& .ps-by{margin:0 0 var(--uk-space-2);font-size:var(--uk-text-xs);font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--uk-color-text-muted)}
& .ps-title{margin:var(--uk-space-3) 0 0}
& .ps-size,& .ps-rating{margin:var(--uk-space-3) 0 0;font-size:var(--uk-text-sm);color:var(--uk-color-text-muted)}
& .ps-rating{display:flex;align-items:center;gap:8px}
& .uk-product-form{gap:var(--uk-space-5)}
& .uk-product-price{font-size:var(--uk-heading-sm);font-weight:500}
& .uk-option--swatches .uk-choices{gap:var(--uk-space-3)}
& .uk-option--swatches .uk-choice>span{flex-direction:column;justify-content:flex-start;gap:6px;width:76px;min-height:0;padding:0;border:0;border-radius:0;background:none;color:var(--uk-color-text-muted);font-size:var(--uk-text-xs);line-height:1.25;text-align:center}
& .uk-option--swatches .uk-swatch{width:64px;height:64px;margin:0;border-radius:var(--uk-radius-sm);box-shadow:inset 0 0 0 1px var(--uk-color-line-strong)}
& .uk-option--swatches .uk-choice>input:checked+span{background:none;color:var(--uk-color-ink);font-weight:600}
& .uk-option--swatches .uk-choice>input:checked+span .uk-swatch{box-shadow:0 0 0 2px var(--uk-color-bg),0 0 0 3px var(--uk-color-ink)}
& .uk-option--swatches .uk-choice--unavailable>span .uk-swatch{opacity:.45}
& .ps-form{scroll-margin-top:110px}
& .ps-facts{display:grid;gap:var(--uk-space-3);margin:0;padding:var(--uk-space-4) 0;list-style:none;border-top:1px solid var(--uk-color-line);border-bottom:1px solid var(--uk-color-line);font-size:var(--uk-text-sm)}
& .ps-facts>li{display:grid;grid-template-columns:22px minmax(0,1fr);gap:12px;align-items:start}
& .ps-facts .uk-icon{margin-top:1px;color:var(--uk-color-accent-text,var(--uk-color-accent))}
& .ps-sub{display:block;margin-top:2px;color:var(--uk-color-text-muted)}
& .ps-fin{margin:0;font-size:var(--uk-text-sm);color:var(--uk-color-text-muted)}
& .ps-fin a{color:var(--uk-color-ink);text-underline-offset:3px}
& .ps-box{display:grid;gap:var(--uk-space-3);padding:var(--uk-space-4);border-radius:var(--uk-radius-md);background:var(--uk-color-muted-bg)}
& .ps-label{margin:0;font-size:var(--uk-text-sm);font-weight:600;color:var(--uk-color-heading)}
& .ps-samples{display:grid;gap:var(--uk-space-2);margin:0;padding:0;list-style:none}
& .ps-sample{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;gap:12px;align-items:center;font-size:var(--uk-text-sm)}
& .ps-sample .uk-swatch{width:28px;height:28px;margin:0;border-radius:var(--uk-radius-sm)}
& .ps-sample .uk-button{min-height:34px;padding:0 14px;font-size:var(--uk-text-xs)}
& .ps-free{color:var(--uk-color-text-muted)}
& .ps-note{margin:0;font-size:var(--uk-text-xs);color:var(--uk-color-text-muted)}
& .ps-help{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;font-size:var(--uk-text-sm);color:var(--uk-color-text-muted)}
& .ps-help a{color:var(--uk-color-ink);text-underline-offset:3px}
& .ps-notes{border-top:1px solid var(--uk-color-line)}
& .ps-notes .uk-disclosure>summary{min-height:56px;padding:0}
& .ps-notes .uk-disclosure>div{margin:0 0 var(--uk-space-5);font-size:var(--uk-text-sm);color:var(--uk-color-text-muted)}
& .ps-bar{display:none}
@media (max-width:900px){
& .ps{padding-top:0}
& .ps-grid{grid-template-columns:minmax(0,1fr);gap:var(--uk-space-5)}
& .ps-media{margin:0 calc(-1 * var(--uk-gutter))}
& .ps-gallery,& .ps-gallery--stack{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:88%;gap:var(--uk-space-2);overflow-x:auto;scroll-snap-type:x mandatory;padding:0 var(--uk-gutter);scroll-padding:0 var(--uk-gutter);scrollbar-width:none}
& .ps-gallery>li{scroll-snap-align:start}
& .ps-gallery>li:first-child,& .ps-gallery>li:last-child:nth-child(even){grid-column:auto}
& .ps-gallery>li:last-child:nth-child(even) .ps-photo{aspect-ratio:1/1}
& .ps-photo,& .ps-gallery>li:first-child .ps-photo,& .ps-gallery--stack .ps-photo{aspect-ratio:1/1}
& .ps-gallery--stack .ps-photo img{height:100%}
& .ps-thumbs{display:none}
& .ps-info{position:static;padding:0}
& .ps-bar{position:sticky;bottom:0;z-index:20;display:flex;align-items:center;gap:12px;margin:var(--uk-space-6) calc(-1 * var(--uk-gutter)) calc(-1 * var(--uk-space-8));padding:10px var(--uk-gutter) calc(10px + env(safe-area-inset-bottom));background:var(--uk-color-bg);border-top:1px solid var(--uk-color-line);box-shadow:0 -12px 24px -18px color-mix(in srgb,var(--uk-color-ink) 40%,transparent)}
& .ps-bar-text{flex:1;min-width:0;display:grid;font-size:var(--uk-text-sm)}
& .ps-bar-name{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-weight:600}
& .ps-bar .uk-button,& .ps-bar form{flex:none;min-height:46px}
}
@supports (animation-timeline:view()){@media (max-width:900px){& .ps{timeline-scope:--ps-buy}& .ps-form{view-timeline:--ps-buy block}& .ps-bar{animation:bar linear both;animation-timeline:--ps-buy;animation-range:exit 0% exit 100%}}@media (max-width:900px) and (prefers-reduced-motion:no-preference){& .ps-bar{animation-name:slide}}}
@keyframes bar{from{opacity:0;visibility:hidden}to{opacity:1;visibility:visible}}
@keyframes slide{from{opacity:0;visibility:hidden;transform:translateY(100%)}to{opacity:1;visibility:visible;transform:none}}
`;

const norm = (s: string | undefined) => String(s ?? '').trim().toLowerCase();
const list = (csv: string | undefined) => String(csv ?? '').split(',').map(norm).filter(Boolean);
const isFree = (m: { amount: number } | null | undefined) => !!m && typeof m.amount === 'number' && m.amount === 0;

export default function ProductShowcase(p: Props) {
  const { t } = p;
  const uid = useId();
  const item = p.product && typeof p.product === 'object' ? p.product : null;
  if (!item) return <>{p.blocks}</>; // no product: the merchant's text blocks alone
  const site = p.site;
  const own = site?.page.kind === 'product' && item.url === site.page.path;
  const attrs = Array.isArray(item.attributes) ? item.attributes.filter((a) => a && Array.isArray(a.values) && a.values.length) : [];
  const attr = (name: string | undefined) => (norm(name) ? attrs.find((a) => norm(a.name) === norm(name) || norm(a.id) === norm(name)) : undefined);
  const value = (a: { values: string[] } | undefined) => (a ? a.values.join(', ') : '');
  const designer = attr(p.designer_attribute);
  const size = list(p.dimension_names).map((n) => attr(n)).filter((a): a is (typeof attrs)[number] => !!a).map((a) => `${a.name} ${value(a)}`).join(' · ');
  const rating = item.rating && t('product.rating') ? item.rating : null;

  // photos: the selected variant's photo first, then the product's others
  const main = item.selected?.image ?? item.image;
  const photos = [main, ...(item.images ?? []).filter((ph) => ph && ph.url !== main?.url)].filter((ph): ph is NonNullable<typeof main> => !!ph && typeof ph.url === 'string');
  const layout = p.gallery === 'stack' ? 'stack' : p.gallery === 'thumbnails' ? 'thumbnails' : 'grid';
  const shown = layout === 'thumbnails' ? photos.slice(0, 1) : photos;
  const photoName = (ph: { alt?: string }, i: number) => (ph.alt && ph.alt !== item.name ? ph.alt : t('product.photo', { number: i + 1 }) || `${item.name} ${i + 1}`);

  // when it ships: the lead time attribute, the (selected variant's) stock state in the store's words, the merchant's note
  const stock = item.selected ? item.selected.stock : item.stock;
  const lead = attr(p.lead_time_attribute);
  const status = stock === 'in_stock' ? t('delivery.in_stock') : stock === 'backorder' ? t('delivery.made_to_order') : stock === 'preorder' ? t('product.preorder') : '';
  const leadText = lead ? t('delivery.ships', { time: value(lead) }) : '';
  const note = stock === 'backorder' ? p.backorder_note : stock === 'in_stock' || (stock === null && item.available) ? p.in_stock_note : '';
  const delivery = attr(p.delivery_attribute);
  const glove = !!delivery && !!norm(p.white_glove_word) && delivery.values.some((v) => norm(v).includes(norm(p.white_glove_word)));
  const assembly = attr(p.assembly_attribute);

  // pay over time: only the merchant's words, or an installed payment app's widget given the price
  const price = item.selected ? item.selected.price : item.price;
  const fin = { href: safeUrl(p.financing_href || undefined) };
  const finWords = p.financing_text ? (
    <p className="ps-fin">
      {p.financing_text}
      {fin.href && p.financing_link_label ? <>{' '}<a href={fin.href}>{p.financing_link_label}</a></> : null}
    </p>
  ) : null;
  const finApp = p.financing_app && p.financing_block && price ? (
    <AppEmbed app={p.financing_app.trim()} block={p.financing_block.trim()} props={{ amount: price.amount, currency: price.currency, product_id: item.id }} minHeight={22}>{finWords}</AppEmbed>
  ) : finWords;

  // samples: the product's own sample variants (one per material), else sample products named after its materials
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

  // help and notes
  const phone = { href: telHref(site?.store.support_phone), text: site?.store.support_phone ?? '' };
  const mail = { href: site?.store.support_email ? safeUrl(`mailto:${site.store.support_email}`) : undefined };
  const refund = { href: safeUrl((site?.store.policies ?? []).find((x) => x.id === 'refund')?.url) };
  const returnsText = String(p.delivery_returns ?? '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
  const details = (p.details ?? []).filter((d) => d && (d.title || d.body));
  const buyId = `${uid}-buy`;
  const labels = {
    add: t('product.add_to_cart'), sold_out: t('product.sold_out'), unavailable: t('product.unavailable'), preorder: t('product.preorder'), backorder: t('product.backorder'),
    was: t('product.was'), now: t('product.now'), quantity: p.show_quantity === 'hide' ? '' : t('common.quantity'), purchase: t('product.purchase_options'), one_time: t('product.one_time'),
    subscribe: t('product.subscribe'), trial: t('product.trial'), save: (percent: number) => t('product.save', { percent }),
    delivered: (every: string) => t('product.delivered', { every }), billed: (every: string) => t('product.billed', { every }),
    payments: (count: number) => t('product.payments', { count }), trial_then: (days: string, price: string) => t('product.trial_then', { days, price }),
    promise: t('product.promise'), addons: t('product.addons'), addon: (name: string, price: string) => t('product.addon', { name, price }),
  };
  const sellLabels = { add: t('product.quick_add'), choose: t('product.choose'), was: t('product.was'), now: t('product.now'), sold_out: t('product.sold_out') };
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

  return (
    <section className="ps">
      <Container>
        <div className="ps-grid">
          <div className="ps-media">
            {shown.length ? (
              <ul className={`ps-gallery ps-gallery--${layout}`} aria-label={t('showcase.gallery') || undefined}>
                {shown.map((ph, i) => (
                  <li key={ph.url}>
                    <a className="ps-photo" href={ph.url} target="_blank" rel="noopener" aria-label={t('showcase.zoom', { number: i + 1 }) || undefined}>
                      <Image image={ph} alt={photoName(ph, i)} sizes={i === 0 || layout === 'stack' || (i === shown.length - 1 && shown.length % 2 === 0) ? '(max-width: 900px) 88vw, 58vw' : '(max-width: 900px) 44vw, 29vw'} priority={i === 0} variantImage={i === 0} />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="ps-empty"><Icon name="box" size={64} /></div>
            )}
            {layout === 'thumbnails' && photos.length > 1 ? (
              <ul className="ps-thumbs">
                {photos.map((ph, i) => (
                  <li key={ph.url}>
                    <a href={ph.url} data-site-photo="" aria-current={i === 0 ? 'true' : undefined}><Image image={ph} alt={photoName(ph, i)} sizes="96px" /></a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="ps-info">
            <div>
              <Breadcrumbs items={[t('navigation.home') ? { name: t('navigation.home'), url: '/' } : null, item.category, { name: item.name, url: item.url }]} label={t('navigation.breadcrumb')} />
              {designer && t('showcase.by') ? <p className="ps-by" style={{ marginTop: 'var(--uk-space-5)' }}>{t('showcase.by', { name: value(designer) })}</p> : null}
              {own ? <h1 className="uk-heading uk-heading--xl ps-title">{item.name}</h1> : <h2 className="uk-heading uk-heading--xl ps-title">{item.name}</h2>}
              {size ? <p className="ps-size">{size}</p> : null}
              {rating ? (
                <p className="ps-rating">
                  <span aria-hidden="true" style={{ display: 'inline-flex', gap: 2, color: 'var(--uk-color-highlight)' }}>
                    {Array.from({ length: Math.round(Math.min(5, Math.max(0, rating.average))) }, (_, i) => <Icon key={i} name="star" size={15} />)}
                  </span>
                  {t('product.rating', { average: String(Math.round(rating.average * 10) / 10), count: String(rating.count) })}
                </p>
              ) : null}
            </div>
            <div className="ps-form" id={buyId}>
              <ProductForm
                product={item} labels={labels} primary={own} locale={site?.locale} addons={p.addons}
                purchaseDefault={p.purchase_default === 'subscribe' ? 'subscription' : 'standard'}
              />
              {p.blocks}
            </div>
            {finApp}
            {facts.length ? <ul className="ps-facts">{facts}</ul> : null}
            {(variantSamples.length || productSamples.length) && t('samples.title') ? (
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
                {p.samples_note ? <p className="ps-note">{p.samples_note}</p> : null}
              </div>
            ) : null}
            {p.pairs?.items?.length ? (
              <div>
                {t('product.pairs_with') ? <p className="ps-label" style={{ marginBottom: 'var(--uk-space-3)' }}>{t('product.pairs_with')}</p> : null}
                <SellList list={p.pairs} labels={sellLabels} />
              </div>
            ) : null}
            {p.show_help !== 'hide' && (phone.href || mail.href) && t('visit.help') ? (
              <p className="ps-help">
                <Icon name="chat" size={18} />
                <span>{t('visit.help')}</span>
                {phone.href ? <a href={phone.href}>{t('visit.call', { phone: phone.text })}</a> : null}
                {mail.href && t('visit.email') ? <a href={mail.href}>{t('visit.email')}</a> : null}
              </p>
            ) : null}
            <div className="ps-notes">
              {item.description.length && t('showcase.details') ? (
                <details className="uk-disclosure" open>
                  <summary>{t('showcase.details')}<Icon name="chevron" size={18} /></summary>
                  <div><RichText value={item.description} /></div>
                </details>
              ) : null}
              {(returnsText.length || refund.href) && t('showcase.delivery_returns') ? (
                <details className="uk-disclosure">
                  <summary>{t('showcase.delivery_returns')}<Icon name="chevron" size={18} /></summary>
                  <div>
                    {returnsText.map((x, i) => <p key={i}>{x}</p>)}
                    {refund.href && t('service.returns_link') ? <p><a href={refund.href} style={{ color: 'var(--uk-color-ink)', textUnderlineOffset: 3 }}>{t('service.returns_link')}</a></p> : null}
                  </div>
                </details>
              ) : null}
              {details.map((d, i) => (
                <details key={i} className="uk-disclosure">
                  <summary>{d.title}<Icon name="chevron" size={18} /></summary>
                  <div>{String(d.body ?? '').split(/\n\s*\n/).map((x, j) => <p key={j}>{x}</p>)}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
        {p.sticky_bar !== 'hide' && item.available ? (
          <div className="ps-bar">
            <div className="ps-bar-text">
              <span className="ps-bar-name">{item.name}</span>
              <Price price={price} compare={item.selected ? item.selected.compare_at : item.compare_at} labels={{ was: t('product.was'), now: t('product.now') }} />
            </div>
            {quickAddable(item) && !item.options.length ? (
              <QuickAdd product={item} labels={{ ...sellLabels, add: t('product.add_to_cart') }} variant="primary" />
            ) : (
              <a className="uk-button uk-button--primary" href={`#${buyId}`}>{t('showcase.jump')}</a>
            )}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
