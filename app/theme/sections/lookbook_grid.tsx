import type { Translate } from 'ui-kit';
import { Container, Image, safeUrl, sectionColours } from 'ui-kit';

// An inspiration lookbook: the merchant's room photos as a mosaic (each tile regular, wide or tall), each with a short
// caption and, when it has a link, opening the room's category or a page with that room's pieces (a Shop the room
// page). Without photos, line-drawn rooms stand in under their captions, so the section looks finished before the
// photography arrives. layout row: one swipeable row. On a phone the mosaic is two across.
export const schema = {
  label: 'Inspiration lookbook',
  icon: 'image',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow', default: 'Inspiration' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Rooms to inspire' },
    { id: 'text', type: 'textarea', label: 'Text' },
    { id: 'link_label', type: 'text', label: 'Link label' },
    { id: 'link_href', type: 'url', label: 'Link' },
    {
      id: 'items', type: 'list', label: 'Photos', max: 9,
      item: [
        { id: 'image', type: 'image', label: 'Photo' },
        { id: 'caption', type: 'text', label: 'Caption' },
        { id: 'link_href', type: 'url', label: 'Link' },
        { id: 'size', type: 'select', label: 'Tile', options: ['regular', 'wide', 'tall'], default: 'regular' },
      ],
      default: [
        { caption: 'Living room', size: 'tall' },
        { caption: 'Bedroom', size: 'regular' },
        { caption: 'Dining', size: 'regular' },
        { caption: 'Reading corner', size: 'wide' },
      ],
    },
    { id: 'layout', type: 'select', label: 'Layout', options: ['mosaic', 'row'], default: 'mosaic' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'muted'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

type Item = { image?: { url: string; alt?: string; width?: number; height?: number; focal?: { x: number; y: number } } | null; caption?: string; link_href?: string; size?: string };
type Props = {
  t: Translate; eyebrow?: string; heading?: string; text?: string; link_label?: string; link_href?: string; items?: Item[]; layout?: string; tone?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

export const styles = `
& .lb{padding:var(--uk-section-md) 0}
& .lb--muted{background:var(--uk-color-muted-bg)}
& .lb-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px 32px;margin-bottom:var(--uk-space-6)}
& .lb-head .uk-heading{margin:0}
& .lb-intro{max-width:36em;margin:var(--uk-space-3) 0 0;color:var(--uk-color-text-muted)}
& .lb-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:clamp(180px,20vw,300px);grid-auto-flow:dense;gap:var(--uk-space-4);margin:0;padding:0;list-style:none}
& .lb-grid>li:only-child{grid-column:1/-1}
& .lb-wide{grid-column:span 2}
& .lb-tall{grid-row:span 2}
& .lb-row{position:relative;display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 2 * var(--uk-space-4)) / 3);gap:var(--uk-space-4);margin:0;padding:0 0 var(--uk-space-3);list-style:none;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:thin}
& .lb-row>li{scroll-snap-align:start;aspect-ratio:4/5}
& .lb-tile{position:relative;display:block;height:100%;overflow:hidden;border-radius:var(--uk-radius-image,var(--uk-radius-md));background:var(--uk-color-tile);color:inherit;text-decoration:none}
& .lb-tile img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
& .lb-art{position:absolute;inset:0;display:grid;place-items:end center;padding:12% 10% 18%;background-color:var(--uk-color-muted-bg);background-image:radial-gradient(color-mix(in srgb,var(--uk-color-ink) 9%,transparent) .6px,transparent 1px);background-size:5px 5px;color:var(--uk-color-outline)}
& .lb--muted .lb-art{background-color:var(--uk-color-surface)}
& .lb-art svg{width:min(100%,420px);max-height:100%}
& .lb-cap{position:absolute;left:0;right:0;bottom:0;padding:var(--uk-space-6) var(--uk-space-4) var(--uk-space-4);font-family:var(--uk-font-heading);font-size:var(--uk-heading-sm);line-height:1.15;overflow-wrap:anywhere;color:var(--uk-color-heading)}
@media (prefers-reduced-motion:no-preference){& .lb-tile img{transition:transform .9s cubic-bezier(.2,.7,.2,1)}& a.lb-tile:hover img{transform:scale(1.035)}}
@media (max-width:700px){
& .lb{padding:var(--uk-section-sm) 0}
& .lb-grid{grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:44vw;gap:var(--uk-space-3)}
& .lb-row{grid-auto-columns:72%;gap:var(--uk-space-3);margin-inline-end:calc(-1 * var(--uk-gutter));padding-inline-end:var(--uk-gutter)}
& .lb-cap{padding:var(--uk-space-5) var(--uk-space-3) var(--uk-space-3);font-size:var(--uk-text-lg)}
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

// A tile: a link when it has one, else a plain figure.
function Tile({ item, n, mosaic }: { item: Item; n: number; mosaic: boolean }) {
  const to = { href: safeUrl(item.link_href || undefined) };
  const photo = item.image?.url ? item.image : null;
  const inner = (
    <>
      {photo ? <Image image={{ url: photo.url, alt: photo.alt ?? '', width: photo.width, height: photo.height, focal: photo.focal }} sizes={mosaic && item.size === 'wide' ? '(max-width: 700px) 100vw, 66vw' : '(max-width: 700px) 50vw, 33vw'} /> : <span className="lb-art"><RoomArt n={n} /></span>}
      {item.caption ? (
        <span className="lb-cap" style={{ ...sectionColours(photo ? { text_colour: '#ffffff' } : {}), background: photo ? 'linear-gradient(180deg, rgba(18, 16, 14, 0), rgba(18, 16, 14, 0.55))' : undefined }}>{item.caption}</span>
      ) : null}
    </>
  );
  return to.href ? <a className="lb-tile" href={to.href}>{inner}</a> : <div className="lb-tile">{inner}</div>;
}

export default function LookbookGrid(p: Props) {
  const items = (p.items ?? []).filter((x) => x && (x.image?.url || x.caption));
  if (!items.length) return null;
  const mosaic = p.layout !== 'row';
  const head = { href: safeUrl(p.link_href || undefined) };
  const paragraphs = String(p.text ?? '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
  return (
    <section className={`lb${p.tone === 'muted' ? ' lb--muted' : ''}`} style={{ ...sectionColours(p) }}>
      <Container>
        {p.eyebrow || p.heading || p.link_label || paragraphs.length ? (
          <div className="lb-head">
            <div>
              {p.eyebrow ? <p className="uk-eyebrow">{p.eyebrow}</p> : null}
              {p.heading ? <h2 className="uk-heading uk-heading--lg">{p.heading}</h2> : null}
              {paragraphs.map((x, i) => <p key={i} className="lb-intro">{x}</p>)}
            </div>
            {p.link_label && head.href ? <a className="uk-link" href={head.href}>{p.link_label}</a> : null}
          </div>
        ) : null}
        <ul className={mosaic ? 'lb-grid' : 'lb-row'}>
          {items.map((x, i) => (
            <li key={i} className={mosaic && x.size === 'wide' ? 'lb-wide' : mosaic && x.size === 'tall' ? 'lb-tall' : undefined}>
              <Tile item={x} n={i} mosaic={mosaic} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
