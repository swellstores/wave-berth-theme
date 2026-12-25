import { useId } from 'react';
import type { ReactElement } from 'react';
import type { ProductData, SiteInfo, Translate } from 'ui-kit';
import { Container, Icon, Image, Price, pricesHiddenFor, ProductInfo, QuickAdd, quickAddable } from 'ui-kit';

// A product page for furniture, decor and lighting, all from the store: large photos (each opens full size), the trail,
// the designer or maker (an attribute), the name, a one-line size (the dimension attributes), the buy box (price,
// options, with material and color values as swatch tiles, purchase options, add-ons from the product's cross-sells,
// quantity), then what furniture shoppers ask next: when it ships (the product's lead time attribute and its stock
// state), how it is delivered (white-glove when its delivery attribute says so) and assembled, how to pay over time
// (only the merchant's own words or an installed payment app's widget; never invented), free or paid material samples
// (a sample variant of the product, or sample products named after its materials), pieces that complete the room (its
// up-sells), who to ask for help (the store's phone and email), and folded notes (description, delivery and returns,
// the merchant's own). On a phone the photos swipe and a buy bar follows the shopper once the buy button has scrolled
// away. The details column sticks below a sticky header (ui-kit's --uk-header-sticky).
// The details column is blocks (2026-11-25) the merchant orders, hides and adds to (ui-kit ProductInfo: one product
// form for the price, options, purchase options, add-ons, quantity and button wherever they sit), by default in the
// order above; the designer and size lines join the name in the heading (ProductInfo heading). The core blocks take the
// theme's type here (styles below). The retired fields are what blocks hold now;
// a template from before blocks is read with the default blocks.
export const schema = {
  label: 'Product showcase',
  icon: 'product',
  fields: [
    { id: 'product', type: 'product', label: 'Product', default: 'current' },
    { id: 'gallery', type: 'select', label: 'Photos', help: 'On wide screens.', options: ['grid', 'stack', 'thumbnails'], default: 'grid', fill: true },
    { id: 'sticky_bar', type: 'select', label: 'Buy bar on phones', options: ['show', 'hide'], default: 'show', fill: true },
    { id: 'show_quantity', type: 'select', label: 'Quantity box', options: ['show', 'hide'], retired: true },
    { id: 'purchase_default', type: 'select', label: 'Purchase option chosen first', options: ['one_time', 'subscribe'], retired: true },
    { id: 'addons', type: 'product_list', label: "Add-on tick boxes (the product's cross-sells)", max: 2, retired: true },
    { id: 'pairs', type: 'product_list', label: "Completes the room (the product's up-sells)", max: 4, retired: true },
    { id: 'designer_attribute', type: 'text', label: 'Attribute shown as "By …" above the name', retired: true },
    { id: 'dimension_names', type: 'text', label: 'Attributes in the size line (comma-separated)', retired: true },
    { id: 'lead_time_attribute', type: 'text', label: 'Lead time attribute', retired: true },
    { id: 'in_stock_note', type: 'text', label: 'Note for products in stock (e.g. your dispatch time)', retired: true },
    { id: 'backorder_note', type: 'text', label: 'Note for products made to order', retired: true },
    { id: 'delivery_attribute', type: 'text', label: 'Delivery attribute', retired: true },
    { id: 'white_glove_word', type: 'text', label: 'Delivery value meaning white glove', retired: true },
    { id: 'white_glove_text', type: 'textarea', label: 'White-glove note', retired: true },
    { id: 'assembly_attribute', type: 'text', label: 'Assembly attribute', retired: true },
    { id: 'financing_text', type: 'text', label: 'Pay over time: your words (shown only when set)', retired: true },
    { id: 'financing_link_label', type: 'text', label: 'Pay over time: link label', retired: true },
    { id: 'financing_href', type: 'url', label: 'Pay over time: link', retired: true },
    { id: 'financing_app', type: 'text', label: "Pay over time: payment app's id (its widget)", retired: true },
    { id: 'financing_block', type: 'text', label: "Pay over time: the app's widget name", retired: true },
    { id: 'sample_word', type: 'text', label: 'Option value that means a sample', retired: true },
    { id: 'material_names', type: 'text', label: 'Options and attributes that name materials', retired: true },
    { id: 'samples', type: 'product_list', label: 'Sample products (named after their material)', max: 24, retired: true },
    { id: 'samples_note', type: 'text', label: 'Note under the samples', retired: true },
    { id: 'show_help', type: 'select', label: 'Help line (store phone and email)', options: ['show', 'hide'], retired: true },
    { id: 'delivery_returns', type: 'textarea', label: 'Delivery and returns notes (every product)', retired: true },
    {
      id: 'details', type: 'list', label: 'More notes on every product (put product facts in its description or attributes)', max: 4, retired: true,
      item: [
        { id: 'title', type: 'text', label: 'Title' },
        { id: 'body', type: 'textarea', label: 'Text' },
      ],
    },
  ],
  blocks: {
    types: [
      'product_breadcrumbs', 'designer_line', 'product_title', 'size_line', 'product_rating', 'product_price', 'variant_picker', 'purchase_choice', 'add_ons', 'product_quantity',
      'add_to_cart', 'pay_over_time', 'shipping_facts', 'material_samples', 'room_pairs', 'help_line', 'product_notes', 'collapsible_row', 'text', 'app_block',
    ],
    max: 30,
    default: [
      { type: 'product_breadcrumbs' }, { type: 'designer_line', props: { attribute: 'Designer' } }, { type: 'product_title' }, { type: 'size_line', props: { names: 'Width, Depth, Height' } },
      { type: 'product_rating' }, { type: 'product_price' }, { type: 'variant_picker' }, { type: 'purchase_choice', props: { first: 'one_time' } },
      { type: 'add_ons', props: { products: { from: 'cross_sells', limit: 2 } } }, { type: 'product_quantity' }, { type: 'add_to_cart' },
      { type: 'pay_over_time', props: {} },
      {
        type: 'shipping_facts',
        props: {
          lead_time_attribute: 'Lead time', delivery_attribute: 'Delivery', white_glove_word: 'white glove',
          white_glove_text: 'Delivered to the room of your choice, unpacked and placed, with the packaging taken away.', assembly_attribute: 'Assembly',
        },
      },
      {
        type: 'material_samples',
        props: { sample_word: 'Sample', material_names: 'Material, Fabric, Finish, Colour, Color', samples: { from: 'collection', collection: 'samples', limit: 24 } },
      },
      { type: 'room_pairs', props: { products: { from: 'up_sells', limit: 3 } } }, { type: 'help_line' }, { type: 'product_notes', props: { details: [] } },
    ],
    required: ['add_to_cart'],
    migrate: [
      { block: 'designer_line', props: { attribute: 'designer_attribute' } },
      { block: 'size_line', props: { names: 'dimension_names' } },
      { block: 'purchase_choice', props: { first: 'purchase_default' } },
      { block: 'add_ons', props: { products: 'addons' } },
      { block: 'product_quantity', when: { show_quantity: 'hide' }, hide: true },
      { block: 'pay_over_time', props: { text: 'financing_text', link_label: 'financing_link_label', href: 'financing_href', app: 'financing_app', block: 'financing_block' } },
      {
        block: 'shipping_facts',
        props: { lead_time_attribute: 'lead_time_attribute', in_stock_note: 'in_stock_note', backorder_note: 'backorder_note', delivery_attribute: 'delivery_attribute', white_glove_word: 'white_glove_word', white_glove_text: 'white_glove_text', assembly_attribute: 'assembly_attribute' },
      },
      { block: 'material_samples', props: { sample_word: 'sample_word', material_names: 'material_names', samples: 'samples', note: 'samples_note' } },
      { block: 'room_pairs', props: { products: 'pairs' } },
      { block: 'help_line', when: { show_help: 'hide' }, hide: true },
      { block: 'product_notes', props: { delivery_returns: 'delivery_returns', details: 'details' } },
    ],
  },
} as const;

type Props = { blocks?: ReactElement[]; t: Translate; site?: SiteInfo; product?: ProductData | null; gallery?: string; sticky_bar?: string };

export const styles = `
& .no-item{padding:var(--uk-section-sm) 0}
& .no-item:not(:has([data-block]>*)){display:none}
& .no-item [data-block]:empty{display:none}
& .no-item .uk-container>div{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--uk-space-4);max-width:640px}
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
@media (min-width:901px){& .ps-gallery--thumbnails>li:not(:first-child){display:none}}
& .ps-thumbs{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:var(--uk-space-2);margin:var(--uk-space-3) 0 0;padding:0;list-style:none}
& .ps-thumbs a{display:block;overflow:hidden;aspect-ratio:1/1;border-radius:var(--uk-radius-sm);background:var(--uk-color-tile);box-shadow:inset 0 0 0 1px var(--uk-color-line)}
& .ps-thumbs a[aria-current]{box-shadow:0 0 0 2px var(--uk-color-ink)}
& .ps-thumbs img{width:100%;height:100%;object-fit:cover}
& .ps-empty{display:grid;place-items:center;aspect-ratio:4/3;border-radius:var(--uk-radius-image,var(--uk-radius-md));background:var(--uk-color-tile);color:var(--uk-color-text-subtle)}
& .ps-info{position:sticky;top:calc(var(--uk-header-sticky, 0px) + 19px);scroll-margin-top:110px}
& .uk-product-head>[data-block-type="designer_line"]:not(:first-child)>.ps-by{margin-top:var(--uk-space-5)}
& [data-block-type="product_title"] .uk-heading{margin:var(--uk-space-3) 0 0}
& .uk-product-rating{gap:8px;margin:var(--uk-space-3) 0 0}
& [data-block-type="product_rating"] .uk-stars{gap:2px;color:var(--uk-color-highlight)}
& [data-block-type="product_rating"] .uk-stars svg{width:15px;height:15px}
& [data-block-type="product_rating"] .uk-stars svg[fill="none"]{display:none}
& .ps-by{margin:0 0 var(--uk-space-2);font-size:var(--uk-text-xs);font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--uk-color-text-muted)}
& .ps-size{margin:var(--uk-space-3) 0 0;font-size:var(--uk-text-sm);color:var(--uk-color-text-muted)}
& .uk-product-form{gap:var(--uk-space-5)}
& .uk-product-price{font-size:var(--uk-heading-sm);font-weight:500}
& .uk-option--swatches .uk-choices{gap:var(--uk-space-3)}
& .uk-option--swatches .uk-choice>span{flex-direction:column;justify-content:flex-start;gap:6px;width:76px;min-height:0;padding:0;border:0;border-radius:0;background:none;color:var(--uk-color-text-muted);font-size:var(--uk-text-xs);line-height:1.25;text-align:center}
& .uk-option--swatches .uk-swatch{width:64px;height:64px;margin:0;border-radius:var(--uk-radius-sm);box-shadow:inset 0 0 0 1px var(--uk-color-line-strong)}
& .uk-option--swatches .uk-choice>input:checked+span{background:none;color:var(--uk-color-ink);font-weight:600}
& .uk-option--swatches .uk-choice>input:checked+span .uk-swatch{box-shadow:0 0 0 2px var(--uk-color-bg),0 0 0 3px var(--uk-color-ink)}
& .uk-option--swatches .uk-choice--unavailable>span .uk-swatch{opacity:.45}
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
& .ps-notes .uk-disclosure>summary{overflow-wrap:anywhere}
& .ps-line{padding:var(--uk-space-4) 0;border-bottom:1px solid var(--uk-color-line);font-size:var(--uk-text-sm);color:var(--uk-color-text-muted);overflow-wrap:anywhere}
& .ps-line strong{font-size:var(--uk-text-md);font-weight:600;color:var(--uk-color-ink)}
& .ps-line p{margin:0}
& .ps-line p+p{margin-top:var(--uk-space-3)}
& .ps-bar{display:none}
@media (max-width:900px){
& .ps{padding-top:0}
& .ps-grid{grid-template-columns:minmax(0,1fr);gap:var(--uk-space-5)}
& .ps-media{margin:0 calc(-1 * var(--uk-gutter))}
& .ps-gallery,& .ps-gallery--stack{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:88%;gap:var(--uk-space-2);overflow-x:auto;scroll-snap-type:x mandatory;padding:0 var(--uk-gutter);scroll-padding:0 var(--uk-gutter);scrollbar-width:none}
& .ps-gallery--one{grid-auto-columns:100%}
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
@supports (animation-timeline:view()){@media (max-width:900px){& .ps{timeline-scope:--ps-buy}& [data-block-type="add_to_cart"]{view-timeline:--ps-buy block}& .ps-bar{animation:bar linear both;animation-timeline:--ps-buy;animation-range:exit 0% exit 100%}}@media (max-width:900px) and (prefers-reduced-motion:no-preference){& .ps-bar{animation-name:slide}}}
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
  // no product (none chosen, or a deleted one): the blocks that need none, within the page's width
  if (!item) return p.blocks ? <section className="no-item"><Container><div>{p.blocks}</div></Container></section> : null;
  const site = p.site;
  const own = site?.page.kind === 'product' && item.url === site.page.path;
  // photos: the selected variant's photo first, then the product's others
  const main = item.selected?.image ?? item.image;
  const photos = [main, ...(item.images ?? []).filter((ph) => ph && ph.url !== main?.url)].filter((ph): ph is NonNullable<typeof main> => !!ph && typeof ph.url === 'string');
  const layout = p.gallery === 'stack' ? 'stack' : p.gallery === 'thumbnails' ? 'thumbnails' : 'grid';
  // every photo is in the list: on phones each layout is one swipe row, and thumbnails hide all but the first on wide screens
  const shown = photos;
  const photoName = (ph: { alt?: string }, i: number) => (ph.alt && ph.alt !== item.name ? ph.alt : t('product.photo', { number: i + 1 }) || `${item.name} ${i + 1}`);

  const price = item.selected ? item.selected.price : item.price;
  const pricesHidden = pricesHiddenFor(site, t('product.sign_in_prices'), { label: t('product.prices_pending'), href: site?.theme_settings?.apply_page });
  const buyId = `${uid}-buy`;
  const sellLabels = { add: t('product.quick_add'), choose: t('product.choose'), was: t('product.was'), now: t('product.now'), sold_out: t('product.sold_out') };
  return (
    <section className="ps">
      <Container>
        <div className="ps-grid">
          <div className="ps-media">
            {shown.length ? (
              <ul className={`ps-gallery ps-gallery--${layout}${photos.length === 1 ? ' ps-gallery--one' : ''}`} aria-label={t('showcase.gallery') || undefined}>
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
          <div className="ps-info" id={buyId}>
            <ProductInfo product={item} primary={own} locale={site?.locale} pricesHidden={pricesHidden} blocks={p.blocks} heading={['designer_line', 'size_line']} />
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
