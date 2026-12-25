import { useId } from 'react';
import type { ReactNode } from 'react';
import type { ProductList, SiteInfo, Translate } from 'ui-kit';
import { ActiveFilters, Container, FilterForm, Icon, Image, Pagination, ProductCard, QuickAdd, SearchBox, sectionColours, SortSelect } from 'ui-kit';

// The store's products as large cards: the page's own list on a category, all-products or search page (with its
// count, sort, filters and pages, all plain forms and links that work without scripts), or any list elsewhere (new
// arrivals, best sellers, a product's pairings). Cards show the product's photo (its second photo on hover), name and
// price (under it a reviews app's stars and review count, read as Store text product.rated), sale and sold-out
// badges, its material or color swatches as small dots, and an optional quick add (only for a
// product with nothing to choose; else "Choose options"): the theme's settings, so every grid's cards are alike, except
// a samples list (cards: samples, the samples page), whose cards always have a quick add and no badges. layout row: one
// swipeable row for a home page or a product page; grid: rows of cards. Filters sit in a sidebar from 1000 px wide (or
// behind a Filter button, at every width, with filters_at: drawer); the sidebar sticks below a sticky header (ui-kit's
// --uk-header-sticky). On a phone they open from the Filter button above the cards. An optional promo tile (the
// merchant's photo and words) takes a place among the cards, two wide: where only one place is left in its row, the
// next card takes that place and the tile starts the next row.
export const schema = {
  label: 'Product grid',
  icon: 'grid',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'New arrivals' },
    { id: 'link_label', type: 'text', label: 'Link label', default: 'View all' },
    { id: 'link_href', type: 'url', label: 'Link', default: '/products' },
    { id: 'products', type: 'product_list', label: 'Store products', max: 48, filters: true, default: { from: 'all', sort: 'newest', limit: 8 } },
    { id: 'layout', type: 'select', label: 'Layout', options: ['grid', 'row'], default: 'grid' },
    { id: 'columns', type: 'select', label: 'Cards across', help: 'On wide screens.', options: ['4', '3', '2'], default: '4' },
    { id: 'cards', type: 'select', label: 'Cards', help: 'The samples option shows cards that each have a quick add and no badges.', options: ['products', 'samples'], default: 'products' },
    { id: 'show_count', type: 'select', label: 'Product count', options: ['show', 'hide'], default: 'show' },
    { id: 'show_sort', type: 'select', label: 'Sort', options: ['show', 'hide'], default: 'show' },
    { id: 'show_filters', type: 'select', label: 'Filters', options: ['show', 'hide'], default: 'show' },
    { id: 'filters_at', type: 'select', label: 'Filters on wide screens', options: ['sidebar', 'drawer'], default: 'sidebar' },
    { id: 'show_search', type: 'select', label: 'Search box', help: 'For the search page.', options: ['hide', 'show'], default: 'hide' },
    { id: 'promo_position', type: 'select', label: 'Promo tile position', options: ['none', '2', '3', '5', '7'], default: 'none' },
    { id: 'promo_image', type: 'image', label: 'Promo tile photo' },
    { id: 'promo_heading', type: 'text', label: 'Promo tile heading' },
    { id: 'promo_text', type: 'text', label: 'Promo tile text' },
    { id: 'promo_label', type: 'text', label: 'Promo tile link label' },
    { id: 'promo_href', type: 'url', label: 'Promo tile link' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'muted'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

type Props = {
  t: Translate; site?: SiteInfo; eyebrow?: string; heading?: string; link_label?: string; link_href?: string; products?: ProductList | null;
  layout?: string; columns?: string; cards?: string;
  show_count?: string; show_sort?: string; show_filters?: string; filters_at?: string; show_search?: string;
  promo_position?: string; promo_image?: { url: string; alt?: string; width?: number; height?: number; focal?: { x: number; y: number } } | null; promo_heading?: string; promo_text?: string; promo_label?: string; promo_href?: string;
  tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};

export const styles = `
& .cg{padding:var(--uk-section-md) 0}
& .cg--main{padding-top:var(--uk-space-6)}
& .cg--muted{background:var(--uk-color-muted-bg)}
& .cg-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px 32px;margin-bottom:var(--uk-space-6)}
& .cg-head .uk-heading{margin:0}
& .cg-search{max-width:720px;margin:0 0 var(--uk-space-6)}
& .cg-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 24px;padding-bottom:var(--uk-space-4);margin-bottom:var(--uk-space-6);border-bottom:1px solid var(--uk-color-line)}
& .cg-count{margin:0;font-size:var(--uk-text-sm);color:var(--uk-color-text-muted)}
& .cg-tools{display:flex;flex-wrap:wrap;align-items:flex-end;gap:12px}
& .cg-tools .uk-field{grid-auto-flow:column;align-items:center;gap:10px;font-weight:500}
& .cg-tools .uk-input{min-height:42px;padding-top:8px;padding-bottom:8px}
& .cg-tools .uk-button{min-height:42px}
& .cg-drawer{margin:0 0 var(--uk-space-6);border:1px solid var(--uk-color-line);border-radius:var(--uk-radius-md);background:var(--uk-color-surface)}
& .cg-drawer>summary{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:52px;padding:0 var(--uk-space-4);font-size:var(--uk-text-sm);font-weight:600;list-style:none;cursor:pointer}
& .cg-drawer>summary::-webkit-details-marker{display:none}
& .cg-drawer[open]>summary .uk-icon{transform:rotate(180deg)}
& .cg-drawer-body{padding:0 var(--uk-space-4) var(--uk-space-5)}
& .cg-drawer-body .uk-filters-form{grid-template-columns:repeat(auto-fill,minmax(200px,1fr));align-items:start}
& .cg-drawer-body .uk-filters-form>.uk-button{grid-column:1/-1;justify-self:start}
& .cg-body{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--uk-space-7)}
& .cg-body--side{grid-template-columns:240px minmax(0,1fr)}
& .cg-side{position:sticky;top:calc(var(--uk-header-sticky, 0px) + 19px);align-self:start;max-height:calc(100vh - var(--uk-header-sticky, 0px) - 43px);overflow:auto;padding-inline-end:4px}
& .cg-side .uk-option{padding-bottom:var(--uk-space-4);border-bottom:1px solid var(--uk-color-line)}
& .cg-side .uk-option>legend{font-size:var(--uk-text-xs);font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--uk-color-text-muted)}
& .cg-side-title{margin:0 0 var(--uk-space-4);font-family:var(--uk-font-heading);font-size:var(--uk-heading-sm);color:var(--uk-color-heading)}
& .cg-body--side .cg-drawer,& .cg-body--side .cg-chips{display:none}
& .cg-chips{margin:calc(-1 * var(--uk-space-3)) 0 var(--uk-space-6)}
& .cg-grid{--uk-columns:4;grid-auto-flow:row dense;column-gap:var(--uk-space-5);row-gap:var(--uk-space-7)}
& .cg--3 .cg-grid{--uk-columns:3}
& .cg--2 .cg-grid{--uk-columns:2}
& .cg-body--side .cg-grid{--uk-columns:3}
& .cg-body--side.cg--2 .cg-grid{--uk-columns:2}
& .cg-item{display:flex;flex-direction:column;gap:var(--uk-space-3);min-width:0}
& .cg-item>a{flex:1}
& .cg-item h2,& .cg-item h3{font-weight:500!important;letter-spacing:.005em}
& .cg-item .uk-price{font-weight:500}
& .uk-badge--sale{background:var(--uk-color-sale-price,var(--uk-color-sale));color:var(--uk-color-bg)}
& .uk-card-badges .uk-badge{border-radius:var(--uk-radius-sm);font-weight:600;letter-spacing:.06em;text-transform:uppercase;font-size:11px}
& .cg-row{position:relative;display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 3 * var(--uk-space-5)) / 4);gap:var(--uk-space-5);margin:0;padding:0 0 var(--uk-space-3);list-style:none;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:thin}
& .cg--3 .cg-row{grid-auto-columns:calc((100% - 2 * var(--uk-space-5)) / 3)}
& .cg--2 .cg-row{grid-auto-columns:calc((100% - var(--uk-space-5)) / 2)}
& .cg-row>li{scroll-snap-align:start}
& .cg-promo-cell{grid-column:span 2}
& .cg-promo{position:relative;display:grid;height:100%;min-height:320px;overflow:hidden;border-radius:var(--uk-radius-image,var(--uk-radius-md));background:var(--uk-color-accent-strong);color:var(--uk-color-on-accent);text-decoration:none}
& .cg-promo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
& .cg-promo-words{position:relative;align-self:end;display:grid;grid-template-columns:minmax(0,1fr);gap:8px;padding:var(--uk-space-6)}
& .cg-promo-words>span{min-width:0;overflow-wrap:anywhere}
& .cg-promo-title{font-family:var(--uk-font-heading);font-size:var(--uk-heading-md);line-height:1.1}
& .cg-empty{margin:var(--uk-space-6) 0 0;color:var(--uk-color-text-muted)}
& .cg-pages{margin-top:var(--uk-space-8)}
@media (prefers-reduced-motion:no-preference){& .cg-drawer>summary .uk-icon{transition:transform .2s}}
@media (max-width:1100px){& .cg-grid,& .cg-body--side .cg-grid{--uk-columns:3}& .cg--2 .cg-grid{--uk-columns:2}& .cg-row{grid-auto-columns:calc((100% - 2 * var(--uk-space-5)) / 3)}}
@media (max-width:999px){& .cg-body--side{grid-template-columns:minmax(0,1fr)}& .cg-side{display:none}& .cg-body--side .cg-drawer,& .cg-body--side .cg-chips{display:block}}
@media (max-width:700px){
& .cg{padding:var(--uk-section-sm) 0}
& .cg--main{padding-top:var(--uk-space-5)}
& .cg-grid,& .cg-body--side .cg-grid,& .cg--3 .cg-grid{--uk-columns:2;column-gap:var(--uk-space-3);row-gap:var(--uk-space-6)}
& .cg--2 .cg-grid{--uk-columns:1}
& .cg-grid>.cg-promo-cell{grid-column:1/-1}
& .cg-row,& .cg--3 .cg-row,& .cg--2 .cg-row{grid-auto-columns:46%;gap:var(--uk-space-3);margin-inline-end:calc(-1 * var(--uk-gutter));padding-inline-end:var(--uk-gutter)}
& .cg-bar{align-items:flex-end}
& .cg-tools .uk-field>.uk-label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
& .cg-promo{min-height:260px}
& .cg-drawer-body .uk-filters-form{grid-template-columns:minmax(0,1fr)}
}
`;

// The section's heading: an h2 (the cards' names are then h3); the search page's own list has the page's h1 (its
// heading, else the store's word for search).
function Head({ eyebrow, heading, link, top }: { eyebrow?: string; heading?: string; link?: ReactNode; top?: boolean }) {
  if (!eyebrow && !heading && !link) return null;
  return (
    <div className="cg-head">
      <div>
        {eyebrow ? <p className="uk-eyebrow">{eyebrow}</p> : null}
        {heading ? (top ? <h1 className="uk-heading uk-heading--xl">{heading}</h1> : <h2 className="uk-heading uk-heading--lg">{heading}</h2>) : null}
      </div>
      {link}
    </div>
  );
}

const pick = (v: string | undefined, allowed: string[], fallback: string) => (v && allowed.includes(v) ? v : fallback);

export default function CollectionGrid(p: Props) {
  const { t } = p;
  const anchor = useId();
  const list = p.products && typeof p.products === 'object' ? p.products : null;
  const items = Array.isArray(list?.items) ? list.items.filter((x) => x && typeof x.id === 'string') : [];
  const main = !!list && Array.isArray(list.sort_options) && list.sort_options.length > 0;
  const chosen = main && Array.isArray(list.active_filters) ? list.active_filters.length : 0;
  const searchPage = p.site?.page.kind === 'search';
  const query = typeof list?.query === 'string' ? list.query : '';
  const showSearch = p.show_search === 'show' && searchPage;
  const none = !items.length && !chosen;
  if (none && !main && !showSearch) return null;
  const layout = main ? 'grid' : pick(p.layout, ['grid', 'row'], 'grid');
  const columns = pick(p.columns, ['4', '3', '2'], '4');
  const filtersOn = main && !none && p.show_filters !== 'hide' && ((list.filters ?? []).length > 0 || chosen > 0);
  const side = filtersOn && p.filters_at !== 'drawer';
  const countText = main && p.show_count !== 'hide'
    ? (query ? t('search.results', { count: list.total, query }) : searchPage ? '' : t('collection.count', { count: list.total }))
    : '';
  const filterLabels = { apply: t('common.apply'), min: t('filter.min'), max: t('filter.max'), count: t('filter.count_word'), remove: t('filter.remove') };
  const cardLabels = { was: t('product.was'), now: t('product.now'), sold_out: t('product.sold_out'), sale: t('product.sale'), rating: (average: number, count: number) => t('product.rated', { average, count }) };
  const addLabels = { add: t('product.quick_add'), choose: t('product.choose'), was: t('product.was'), now: t('product.now'), sold_out: t('product.sold_out') };
  const promoAt = p.promo_position && p.promo_position !== 'none' && (p.promo_heading || p.promo_image?.url) ? Number(p.promo_position) : 0;
  const promo = { href: p.promo_href || '/products' };
  const level = p.heading || (showSearch && main) ? 3 : 2;
  // the theme's settings (every one, defaults filled in; a value of the wrong kind, or site data without theme settings,
  // is the schema's default); a samples list keeps a quick add on each card and no badges
  const ts = p.site?.theme_settings ?? {};
  const on = (id: string, fallback: boolean) => (typeof ts[id] === 'boolean' ? ts[id] as boolean : fallback);
  const samples = p.cards === 'samples';
  const look = { swap: on('card_photo_hover', true), swatches: on('card_swatches', true), badges: !samples && on('card_badges', true), quick: samples || on('card_quick_add', false) };
  const cards = items.map((x, i) => (
    <li key={x.id} className="cg-item">
      <ProductCard
        product={x} labels={cardLabels} level={level} priority={main && i < 4} badges={look.badges} swap={look.swap} swatches={look.swatches ? 5 : 0}
        sizes={layout === 'row' ? '(max-width: 700px) calc(46vw - 23px), (max-width: 1200px) 25vw, 302px' : '(max-width: 700px) calc(50vw - 30px), (max-width: 1100px) 33vw, (max-width: 1200px) 25vw, 302px'}
      />
      {look.quick ? <QuickAdd product={x} labels={addLabels} full /> : null}
    </li>
  ));
  if (promoAt && promoAt <= cards.length + 1) {
    cards.splice(promoAt - 1, 0, (
      <li key="promo" className="cg-promo-cell">
        <a className="cg-promo" href={promo.href}>
          {p.promo_image?.url ? <Image image={{ url: p.promo_image.url, alt: p.promo_image.alt ?? '', width: p.promo_image.width, height: p.promo_image.height, focal: p.promo_image.focal }} sizes="(max-width: 700px) 100vw, 50vw" /> : null}
          <span className="cg-promo-words" style={{ ...sectionColours(p.promo_image?.url ? { text_colour: '#ffffff' } : {}), background: p.promo_image?.url ? 'linear-gradient(180deg, rgba(18, 16, 14, 0), rgba(18, 16, 14, 0.6))' : undefined }}>
            {p.promo_heading ? <span className="cg-promo-title">{p.promo_heading}</span> : null}
            {p.promo_text ? <span>{p.promo_text}</span> : null}
            {p.promo_label ? <span className="uk-link" style={{ justifySelf: 'start', color: 'inherit' }}>{p.promo_label}</span> : null}
          </span>
        </a>
      </li>
    ));
  }
  const emptyText = searchPage ? (query ? t('search.empty') : '') : t('collection.empty');
  const link = p.link_label && !main ? <a className="uk-link" href={p.link_href || '/products'}>{p.link_label}</a> : null;
  const sort = main && p.show_sort !== 'hide' ? (
    <SortSelect
      list={list} anchor={anchor}
      labels={{ label: t('sort.label'), apply: t('common.apply'), featured: t('sort.featured'), best_selling: t('sort.best_selling'), newest: t('sort.newest'), price_asc: t('sort.price_low'), price_desc: t('sort.price_high'), name: t('sort.name') }}
    />
  ) : null;
  // closed even while filters are chosen, so a filtered page opens at its products; the chosen filters' removal links
  // under it (beside the sidebar, the sidebar's own form shows them)
  const drawer = filtersOn ? (
    <>
      <details className="cg-drawer">
        <summary>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}><Icon name="sliders" size={18} />{chosen ? `${t('filter.button')} (${chosen})` : t('filter.button')}</span>
          <Icon name="chevron" size={18} />
        </summary>
        <div className="cg-drawer-body"><FilterForm list={list} labels={filterLabels} anchor={anchor} active={false} /></div>
      </details>
      {chosen ? <div className="cg-chips"><ActiveFilters list={list} labels={{ remove: filterLabels.remove }} anchor={anchor} /></div> : null}
    </>
  ) : null;
  const grid = cards.length ? (
    layout === 'row'
      ? <ul className="uk-grid--products cg-row">{cards}</ul>
      : <ul className="uk-grid uk-grid--products cg-grid">{cards}</ul>
  ) : main && !none && t('filter.empty') ? <p className="cg-empty">{t('filter.empty')}</p> : null;
  return (
    <section id={main ? anchor : undefined} className={`cg cg--${columns}${main ? ' cg--main' : ''}${p.tone === 'muted' ? ' cg--muted' : ''}`} style={{ ...sectionColours(p) }}>
      <Container>
        <Head eyebrow={p.eyebrow} heading={showSearch && main ? p.heading || t('search.search') : p.heading} link={link} top={showSearch && main} />
        {showSearch ? <div className="cg-search"><SearchBox query={query} labels={{ field: t('search.field'), button: t('search.search') }} /></div> : null}
        {none && main && emptyText ? <p className="cg-empty">{emptyText}</p> : null}
        {main && !none ? (
          <div className="cg-bar">
            {countText ? <p className="cg-count">{countText}</p> : <span />}
            <div className="cg-tools">{sort}</div>
          </div>
        ) : null}
        {side ? (
          <div className={`cg-body cg-body--side cg--${columns}`}>
            <aside className="cg-side" aria-label={t('filter.button') || undefined}>
              {t('filter.button') ? <p className="cg-side-title">{t('filter.button')}</p> : null}
              <FilterForm list={list} labels={filterLabels} anchor={anchor} />
            </aside>
            <div>{drawer}{grid}</div>
          </div>
        ) : (
          <>{drawer}{grid}</>
        )}
        {main && list.pages > 1 && (list.prev_url || list.next_url) ? (
          <div className="cg-pages">
            <Pagination list={list} prev={t('pagination.previous')} next={t('pagination.next')} label={t('pagination.label')} page={t('pagination.page')} of={t('pagination.of')} anchor={anchor} />
          </div>
        ) : null}
      </Container>
    </section>
  );
}
