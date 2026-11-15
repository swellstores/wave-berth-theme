import type { ReactElement } from 'react';
import type { Translate } from 'ui-kit';
import { Container, ShoppableImage, sectionColours } from 'ui-kit';

// A room photo with a pin on each piece in it (Product pin blocks: the merchant picks the product and where its pin
// sits). A pin opens a small card with the piece's photo, name, price and quick add, so a shopper can buy straight from
// the room; the photo keeps its own shape at every width, so pins stay on their pieces. Beside the photo (or above it,
// full width) the merchant's words and a link, e.g. to the room's category. Without a photo, a line-drawn room stands in
// until one is added.
export const schema = {
  label: 'Shop the room',
  icon: 'image',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow', default: 'Shop the room' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Put together, piece by piece' },
    { id: 'text', type: 'textarea', label: 'Text', default: 'Select a piece in the photo to see it and add it to your cart.' },
    { id: 'image', type: 'image', label: 'Room photo' },
    { id: 'link_label', type: 'text', label: 'Link label' },
    { id: 'link_href', type: 'url', label: 'Link' },
    { id: 'layout', type: 'select', label: 'Layout', options: ['photo_left', 'photo_right', 'full'], default: 'photo_left' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'muted'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background colour' },
    { id: 'text_colour', type: 'color', label: 'Text colour' },
    { id: 'accent_colour', type: 'color', label: 'Accent colour' },
  ],
  blocks: {
    types: ['hotspot'],
    max: 8,
    default: [
      { type: 'hotspot', props: { x: '30', y: '65' } },
      { type: 'hotspot', props: { x: '55', y: '45' } },
      { type: 'hotspot', props: { x: '80', y: '70' } },
    ],
  },
} as const;

type Props = {
  t: Translate; eyebrow?: string; heading?: string; text?: string; image?: { url: string; alt?: string; width?: number; height?: number; focal?: { x: number; y: number } } | null;
  link_label?: string; link_href?: string; layout?: string; tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string; blocks: ReactElement[];
};

export const styles = `
& .sr{padding:var(--uk-section-md) 0}
& .sr--muted{background:var(--uk-color-muted-bg)}
& .sr-grid{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:clamp(32px,5vw,88px);align-items:center}
& .sr-grid--right{grid-template-columns:minmax(0,1fr) minmax(0,1.6fr)}
& .sr-grid--right .sr-photo{order:2}
& .sr-grid--full{grid-template-columns:minmax(0,1fr);gap:var(--uk-space-6)}
& .sr-grid--full .sr-words{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px 48px;order:-1}
& .sr-grid--full .sr-words>div{max-width:640px}
& .sr-words .uk-heading{margin:0}
& .sr-text{margin:var(--uk-space-4) 0 0;max-width:34em;color:var(--uk-color-text-muted)}
& .sr-link{display:inline-block;margin-top:var(--uk-space-5)}
& .sr-grid--full .sr-link{margin-top:0}
& .uk-shoppable-media{border-radius:var(--uk-radius-image,var(--uk-radius-md))}
& .uk-shoppable>[data-block]{position:absolute;inset:0;pointer-events:none}
& .uk-hotspot{pointer-events:auto}
& .uk-hotspot-pin{border-radius:50%}
& .uk-hotspot-card{border-radius:var(--uk-radius-md);text-align:left}
& .sr-art{display:grid;place-items:end center;aspect-ratio:4/3;padding:12% 8% 0;border-radius:var(--uk-radius-image,var(--uk-radius-md));background-color:var(--uk-color-muted-bg);background-image:radial-gradient(color-mix(in srgb,var(--uk-color-ink) 9%,transparent) .6px,transparent 1px);background-size:5px 5px;color:var(--uk-color-outline)}
& .sr--muted .sr-art{background-color:var(--uk-color-surface)}
& .sr-art svg{width:100%;height:auto}
& .sr-hint{display:none;margin:var(--uk-space-3) 0 0;font-size:var(--uk-text-xs);color:var(--uk-color-text-muted)}
& .sr-photo:has(.uk-hotspot) .sr-hint{display:block}
@media (max-width:900px){
& .sr{padding:var(--uk-section-sm) 0}
& .sr-grid,& .sr-grid--right{grid-template-columns:minmax(0,1fr);gap:var(--uk-space-5)}
& .sr-photo,& .sr-grid--right .sr-photo{order:0;margin:0 calc(-1 * var(--uk-gutter))}
& .sr-words{order:-1}
& .uk-shoppable-media,& .sr-art{border-radius:0}
& .sr-hint{padding:0 var(--uk-gutter)}
}
`;

// A line-drawn living room for a section without its photo yet.
function RoomArt() {
  const lines = [
    'M24 252h352', 'M96 238v-50q0-14 14-14h180q14 0 14 14v50', 'M74 238v-36q0-12 12-12h10v48', 'M326 238v-36q0-12-12-12h-10v48', 'M74 238h252', 'M92 238v12M308 238v12',
    'M150 128h100v-64h-100z', 'M162 116l24-26 18 18 12-12 22 20', 'M356 250V120q0-62-62-62', 'M270 58h48l10 22h-68z', 'M34 250l6-34h28l6 34z', 'M54 216q-4-28 14-44', 'M54 216q-14-18-30-16',
  ];
  return (
    <svg viewBox="0 0 400 270" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {lines.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

export default function ShopTheRoom(p: Props) {
  const { t } = p;
  const layout = p.layout === 'photo_right' ? 'right' : p.layout === 'full' ? 'full' : 'left';
  const paragraphs = String(p.text ?? '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
  const blocks = Array.isArray(p.blocks) ? p.blocks : [];
  const img = p.image && p.image.url ? { url: p.image.url, alt: p.image.alt ?? '', width: p.image.width, height: p.image.height, focal: p.image.focal } : null;
  const words = (
    <div className="sr-words">
      <div>
        {p.eyebrow ? <p className="uk-eyebrow">{p.eyebrow}</p> : null}
        {p.heading ? <h2 className="uk-heading uk-heading--lg">{p.heading}</h2> : null}
        {paragraphs.map((x, i) => <p key={i} className="sr-text">{x}</p>)}
      </div>
      {p.link_label ? <a className="uk-link sr-link" href={p.link_href || '/categories'}>{p.link_label}</a> : null}
    </div>
  );
  return (
    <section className={`sr${p.tone === 'muted' ? ' sr--muted' : ''}`} style={{ ...sectionColours(p) }}>
      <Container>
        <div className={`sr-grid sr-grid--${layout}`}>
          <div className="sr-photo">
            {img ? (
              <ShoppableImage image={img} sizes={layout === 'full' ? '100vw' : '(max-width: 900px) 100vw, 62vw'}>{blocks}</ShoppableImage>
            ) : (
              <div className="uk-shoppable"><div className="sr-art"><RoomArt /></div>{blocks}</div>
            )}
            {t('room.hint') ? <p className="sr-hint">{t('room.hint')}</p> : null}
          </div>
          {words}
        </div>
      </Container>
    </section>
  );
}
