import type { CollectionData, SiteInfo, Translate } from 'ui-kit';
import { Container, Icon, Image, sectionColours } from 'ui-kit';

// Shopping by room or by style: the store's categories as large photo tiles (Swell categories: a store keeps rooms such
// as Living room or Bedroom, and styles such as Mid-century, as categories). Each tile is the category's own photo and
// name, linking to it; without a photo, a line-drawn room in the store's colors stands in. The categories come from
// the store: the top-level ones, the ones the merchant picks, or (on a category page) the page's own subcategories.
// layout row: one swipeable row (the next tile peeks in, so it reads as more); grid: up to the chosen columns;
// mosaic: the first tile large beside the others, and some of the others wider, so any number of tiles fills its rows.
// Phones: row and mosaic swipe, grid is two across.
export const schema = {
  label: 'Shop by room or style',
  icon: 'grid',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Shop by room' },
    { id: 'text', type: 'textarea', label: 'Text' },
    { id: 'link_label', type: 'text', label: 'Link label', default: 'All categories' },
    { id: 'link_href', type: 'url', label: 'Link', default: '/categories' },
    { id: 'source', type: 'select', label: 'Show', options: ['categories', 'subcategories'], default: 'categories' },
    { id: 'collections', type: 'collection_list', label: 'Categories', help: 'For example, rooms or styles.', max: 12, default: { from: 'top', limit: 6 } },
    { id: 'collection', type: 'collection', label: 'Category whose subcategories show', help: 'Used when Show is set to subcategories.' },
    { id: 'layout', type: 'select', label: 'Layout', options: ['row', 'grid', 'mosaic'], default: 'row' },
    { id: 'columns', type: 'select', label: 'Tiles across', help: 'For the grid layout.', options: ['3', '4', '5'], default: '4' },
    { id: 'shape', type: 'select', label: 'Tile shape', help: 'For the row and grid layouts.', options: ['portrait', 'square', 'landscape'], default: 'portrait' },
    { id: 'names', type: 'select', label: 'Names', options: ['over', 'below'], default: 'over' },
    { id: 'page_list', type: 'select', label: "The categories page's own list", help: "Its heading is the page's.", options: ['no', 'yes'], default: 'no' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'muted'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

type Tile = { slug: string; name: string; url: string; image: CollectionData['image'] };
type Props = {
  t: Translate; site?: SiteInfo; page_list?: string; eyebrow?: string; heading?: string; text?: string; link_label?: string; link_href?: string; source?: string;
  collections?: CollectionData[] | null; collection?: CollectionData | null; layout?: string; columns?: string; shape?: string; names?: string; tone?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

export const styles = `
& .rt{padding:var(--uk-section-md) 0}
& .rt--muted{background:var(--uk-color-muted-bg)}
& .rt-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px 32px;margin-bottom:var(--uk-space-6)}
& .rt-head .uk-heading{margin:0}
& .rt-intro{max-width:36em;margin:var(--uk-space-3) 0 0;color:var(--uk-color-text-muted)}
& .rt-list{position:relative;display:grid;gap:var(--uk-space-4);margin:0;padding:0;list-style:none}
& .rt-list--grid{grid-template-columns:repeat(var(--rt-cols,4),minmax(0,1fr))}
& .rt-list--row{grid-auto-flow:column;grid-auto-columns:calc((100% - 3 * var(--uk-space-4)) / 4.25);overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:thin;padding-bottom:var(--uk-space-3)}
& .rt-list--row>li{scroll-snap-align:start}
& .rt-list--mosaic{grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:1fr}
& .rt-list--mosaic>.rt-big{grid-row:span 2}
& .rt-list--mosaic>.rt-half{grid-column:span 2}
& .rt-list--mosaic>.rt-full{grid-column:1/-1}
& .rt-tile{position:relative;display:block;height:100%;color:inherit;text-decoration:none}
& .rt-media{position:relative;display:block;overflow:hidden;border-radius:var(--uk-radius-image,var(--uk-radius-md));background:var(--uk-color-tile);aspect-ratio:4/5}
& .rt--square .rt-media{aspect-ratio:1/1}
& .rt--landscape .rt-media{aspect-ratio:4/3}
& .rt-list--mosaic .rt-media{aspect-ratio:auto;height:100%;min-height:220px}
& .rt-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
& .rt-art{position:absolute;inset:0;display:grid;place-items:end center;padding:18% 10% 0;background-color:var(--uk-color-muted-bg);background-image:radial-gradient(color-mix(in srgb,var(--uk-color-ink) 9%,transparent) .6px,transparent 1px);background-size:5px 5px;color:var(--uk-color-outline)}
& .rt--muted .rt-art{background-color:var(--uk-color-surface)}
& .rt-art svg{width:100%;height:auto}
& .rt-over{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:flex-end;justify-content:space-between;gap:12px;padding:var(--uk-space-6) var(--uk-space-4) var(--uk-space-4)}
& .rt-name{font-family:var(--uk-font-heading);font-size:var(--uk-heading-sm);line-height:1.15;color:var(--uk-color-heading)}
& .rt-list--mosaic>li:first-child .rt-name{font-size:var(--uk-heading-md)}
& .rt-below{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:var(--uk-space-3)}
& .rt-go{display:inline-grid;place-items:center;flex:none;width:36px;height:36px;border:1.5px solid currentColor;border-radius:50%}
& .rt-tile:focus-visible{outline-offset:4px}
@media (prefers-reduced-motion:no-preference){& .rt-media img{transition:transform .8s cubic-bezier(.2,.7,.2,1)}& .rt-tile:hover .rt-media img{transform:scale(1.035)}& .rt-go{transition:transform .25s ease}& .rt-tile:hover .rt-go{transform:translateX(calc(3px * var(--uk-dir, 1)))}}
@media (max-width:1100px){& .rt-list--grid{grid-template-columns:repeat(min(var(--rt-cols,4),3),minmax(0,1fr))}& .rt-list--row{grid-auto-columns:calc((100% - 2 * var(--uk-space-4)) / 3.25)}}
@media (max-width:700px){
& .rt{padding:var(--uk-section-sm) 0}
& .rt-list{gap:var(--uk-space-3)}
& .rt-list--grid{grid-template-columns:repeat(2,minmax(0,1fr))}
& .rt-list--row,& .rt-list--mosaic{grid-template-columns:none;grid-template-rows:none;grid-auto-flow:column;grid-auto-columns:72%;grid-auto-rows:auto;overflow-x:auto;scroll-snap-type:x mandatory;margin-inline-end:calc(-1 * var(--uk-gutter));padding-inline-end:var(--uk-gutter)}
& .rt-list--mosaic>:is(li,.rt-big,.rt-half,.rt-full){grid-column:auto;grid-row:auto}
& .rt-list--mosaic .rt-media{aspect-ratio:4/5;height:auto;min-height:0}
& .rt-list--row>li,& .rt-list--mosaic>li{scroll-snap-align:start}
& .rt-over{padding:var(--uk-space-5) var(--uk-space-3) var(--uk-space-3)}
}
`;

// Line-drawn rooms for tiles without a photo, in turn: living, bed, dining, reading.
const ROOMS = [
  ['M24 252h352', 'M96 238v-50q0-14 14-14h180q14 0 14 14v50', 'M74 238v-36q0-12 12-12h10v48', 'M326 238v-36q0-12-12-12h-10v48', 'M74 238h252', 'M92 238v12M308 238v12', 'M150 128h100v-64h-100z', 'M356 250V120q0-62-62-62', 'M270 58h48l10 22h-68z'],
  ['M24 252h352', 'M110 236V118q0-10 10-10h160q10 0 10 10v118', 'M96 236v-46h208v46', 'M126 190v-20q0-6 6-6h52q6 0 6 6v20', 'M214 190v-20q0-6 6-6h52q6 0 6 6v20', 'M100 236v14M300 236v14', 'M318 250v-58h46v58', 'M318 214h46', 'M341 192v-30', 'M326 162h30l-6-22h-18z'],
  ['M24 252h352', 'M200 20v60', 'M172 104q28-36 56 0z', 'M110 168h180', 'M126 168v82M274 168v82', 'M76 250V140', 'M76 206h36', 'M112 206v44', 'M324 250V140', 'M324 206h-36', 'M288 206v44'],
  ['M24 252h352', 'M120 236v-80q0-16 16-16h88q16 0 16 16v80', 'M104 236v-48q0-10 10-10h14v58', 'M256 236v-48q0-10-10-10h-14v58', 'M104 236h152', 'M116 236v14M244 236v14', 'M296 250l8-40h40l8 40z', 'M324 210q-4-34 20-58', 'M324 210q-20-24-44-22', 'M70 250V96', 'M48 96h44l-8-32h-28z', 'M56 250h28'],
];
function RoomArt({ n }: { n: number }) {
  return (
    <svg viewBox="0 0 400 270" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {(ROOMS.find((_, i) => i === n % ROOMS.length) ?? []).map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

// How a mosaic of n tiles, four columns wide, fills its rows: the first is two by two, tiles 2 to 5 stand beside it
// (wider when there are fewer), and the rows below take four, the last one's tiles wider when it has fewer.
function mosaicTile(i: number, n: number): string {
  if (i === 0) return n === 1 ? 'rt-big rt-full' : 'rt-big rt-half';
  if (n === 2) return 'rt-big rt-half';
  if (n === 3 || (n === 4 && i === 1)) return 'rt-half';
  const last = (n - 5) % 4;
  if (n > 5 && i >= n - last) {
    if (last === 1) return 'rt-full';
    if (last === 2 || i === n - 1) return 'rt-half';
  }
  return '';
}

const pick = (v: string | undefined, allowed: string[], fallback: string) => (v && allowed.includes(v) ? v : fallback);

export default function RoomTiles(p: Props) {
  const layout = pick(p.layout, ['row', 'grid', 'mosaic'], 'row');
  const shape = pick(p.shape, ['portrait', 'square', 'landscape'], 'portrait');
  const columns = pick(p.columns, ['3', '4', '5'], '4');
  const sub = p.source === 'subcategories';
  const parent = sub && p.collection && typeof p.collection === 'object' ? p.collection : null;
  const tiles: Tile[] = (sub ? (parent?.children ?? []) : Array.isArray(p.collections) ? p.collections : [])
    .filter((c): c is Tile => !!c && typeof c.url === 'string' && typeof c.name === 'string' && c.name !== '');
  const own = p.page_list === 'yes' && p.site?.page.kind === 'categories';
  if (!tiles.length && !(own && p.t('collection.no_categories'))) return null;
  const over = p.names !== 'below';
  const paragraphs = String(p.text ?? '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
  const head = p.eyebrow || p.heading || p.link_label || paragraphs.length;
  return (
    <section className={`rt rt--${shape}${p.tone === 'muted' ? ' rt--muted' : ''}`} style={{ ...sectionColours(p) }}>
      <Container>
        {own && !p.heading && p.site?.page.title ? <h1 className="uk-visually-hidden">{p.site.page.title}</h1> : null}
        {head ? (
          <div className="rt-head">
            <div>
              {p.eyebrow ? <p className="uk-eyebrow">{p.eyebrow}</p> : null}
              {p.heading ? (own ? <h1 className="uk-heading uk-heading--xl">{p.heading}</h1> : <h2 className="uk-heading uk-heading--lg">{p.heading}</h2>) : null}
              {paragraphs.map((x, i) => <p key={i} className="rt-intro">{x}</p>)}
            </div>
            {p.link_label ? <a className="uk-link" href={p.link_href || '/categories'}>{p.link_label}</a> : null}
          </div>
        ) : null}
        {!tiles.length ? <p className="rt-intro">{p.t('collection.no_categories')}</p> : null}
        <ul className={`rt-list rt-list--${layout}`} style={{ '--rt-cols': columns }}>
          {tiles.map((c, i) => {
            const cell = layout === 'mosaic' ? mosaicTile(i, tiles.length) : '';
            return (
            <li key={c.slug || i} className={cell || undefined}>
              <a className="rt-tile" href={c.url}>
                <span className="rt-media">
                  {c.image?.url ? <Image image={c.image} alt="" sizes={cell ? `(max-width: 700px) calc(72vw - 35px), ${cell.includes('full') ? '100vw' : '50vw'}` : '(max-width: 700px) calc(72vw - 35px), (max-width: 1200px) 25vw, 284px'} /> : <span className="rt-art"><RoomArt n={i} /></span>}
                  {over ? (
                    <span className="rt-over" style={{ ...sectionColours(c.image?.url ? { text_colour: '#ffffff' } : {}), background: c.image?.url ? 'linear-gradient(180deg, rgba(18, 16, 14, 0), rgba(18, 16, 14, 0.55))' : undefined }}>
                      <span className="rt-name">{c.name}</span>
                      <span className="rt-go" aria-hidden="true"><Icon name="arrow" size={16} /></span>
                    </span>
                  ) : null}
                </span>
                {over ? null : (
                  <span className="rt-below">
                    <span className="rt-name">{c.name}</span>
                    <span aria-hidden="true" style={{ color: 'var(--uk-color-text-muted)' }}><Icon name="arrow" size={18} /></span>
                  </span>
                )}
              </a>
            </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
