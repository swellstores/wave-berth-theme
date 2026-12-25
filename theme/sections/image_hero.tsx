import type { ReactNode } from 'react';
import type { SiteInfo } from 'ui-kit';
import { Container, Image, sectionColours } from 'ui-kit';

// The opening image: a full-width photo with the merchant's words over it (overlay), or beside it on a plain band
// (split). Without a photo, a line-drawn room in the store's colors stands in, so a new store looks finished. On a
// phone the overlay keeps its photo tall and its words at the bottom over a dark fade; the split puts the photo first.
// Both show the phone photo there, when there is one; a phone photo alone is the photo on every screen.
// Words over a photo are light whatever the palette (their own text color when set), because the fade under them is
// dark: a photo is not a theme color.
export const schema = {
  label: 'Image hero',
  icon: 'image',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Discover our latest products' },
    { id: 'text', type: 'textarea', label: 'Text', default: 'Shop furniture, lighting and decor for every room.' },
    { id: 'image', type: 'image', label: 'Photo' },
    { id: 'image_phone', type: 'image', label: 'Photo on phones', help: 'Optional. Use a taller crop.' },
    { id: 'primary_label', type: 'text', label: 'Button', default: 'Shop new arrivals' },
    { id: 'primary_href', type: 'url', label: 'Button link', default: '/products?sort=newest' },
    { id: 'secondary_label', type: 'text', label: 'Second button', default: 'Shop by room' },
    { id: 'secondary_href', type: 'url', label: 'Second button link', default: '/categories' },
    { id: 'layout', type: 'select', label: 'Layout', options: ['overlay', 'split'], default: 'overlay' },
    { id: 'height', type: 'select', label: 'Height', options: ['tall', 'medium', 'short'], default: 'tall' },
    { id: 'position', type: 'select', label: 'Words', help: 'For the overlay layout.', options: ['bottom_left', 'center', 'bottom_center'], default: 'bottom_left' },
    { id: 'fade', type: 'select', label: 'Fade under the words', help: 'For the overlay layout.', options: ['soft', 'strong', 'none'], default: 'soft' },
    { id: 'photo_side', type: 'select', label: 'Photo side', help: 'For the split layout.', options: ['right', 'left'], default: 'right' },
    { id: 'background_colour', type: 'color', label: 'Background color', help: 'For the split layout.' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Button color' },
  ],
} as const;

type Img = { url: string; alt?: string; width?: number; height?: number; focal?: { x: number; y: number } };
type Props = {
  site?: SiteInfo; eyebrow?: string; heading?: string; text?: string; image?: Img | null; image_phone?: Img | null;
  primary_label?: string; primary_href?: string; secondary_label?: string; secondary_href?: string;
  layout?: string; height?: string; position?: string; fade?: string; photo_side?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

export const styles = `
& .ih{position:relative;padding:0;overflow:hidden}
& .ih-frame{position:relative;display:grid;min-height:min(88vh,880px)}
& .ih--medium .ih-frame{min-height:min(70vh,720px)}
& .ih--short .ih-frame{min-height:min(52vh,540px)}
& .ih-photo,& .ih-art{position:absolute;inset:0}
& .ih-photo img{width:100%;height:100%;object-fit:cover}
& .ih-photo--phone{display:none}
& .ih-art{display:grid;place-items:end center;padding:8% 6% 0;background-color:var(--uk-color-muted-bg);background-image:radial-gradient(color-mix(in srgb,var(--uk-color-ink) 9%,transparent) .6px,transparent 1px);background-size:5px 5px;color:var(--uk-color-outline)}
& .ih-art svg{width:min(760px,58%);height:auto;max-height:78%}
& .ih--bottom_left .ih-art{justify-items:end}
& .ih--center .ih-art{opacity:.45}
& .ih--bottom_center .ih-art{align-items:start;padding-top:6%}
& .ih--bottom_center .ih-art svg{max-height:52%}
& .ih-split .ih-art svg{width:min(560px,92%)}
& .ih-fade{position:absolute;inset:0;pointer-events:none}
& .ih-copy{position:relative;z-index:1;display:flex;align-items:flex-end;padding:var(--uk-space-9) 0 var(--uk-space-8)}
& .ih--center .ih-copy{align-items:center;text-align:center}
& .ih--bottom_center .ih-copy{text-align:center}
& .ih-words{max-width:640px;overflow-wrap:anywhere}
& .ih--center .ih-words,& .ih--bottom_center .ih-words{margin:0 auto}
& .ih-words .uk-eyebrow{margin-bottom:var(--uk-space-4)}
& .ih-text{margin:var(--uk-space-4) 0 0;max-width:34em;font-size:var(--uk-text-lg);line-height:1.55}
& .ih--center .ih-text,& .ih--bottom_center .ih-text{margin-inline:auto}
& .ih-actions{display:flex;flex-wrap:wrap;gap:var(--uk-space-3);margin-top:var(--uk-space-6)}
& .ih--center .ih-actions,& .ih--bottom_center .ih-actions{justify-content:center}
& .ih-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);min-height:min(80vh,820px);background:var(--uk-color-muted-bg)}
& .ih-split--left{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)}
& .ih-split .ih-copy{align-items:center;padding:var(--uk-space-8) clamp(24px,6vw,96px)}
& .ih-split--left .ih-copy{order:2}
& .ih-split .ih-media{position:relative;min-height:420px}
& .ih--medium .ih-split{min-height:min(64vh,640px)}
& .ih--short .ih-split{min-height:min(48vh,500px)}
@media (prefers-reduced-motion:no-preference){& .ih-photo img{animation:settle 1.6s cubic-bezier(.2,.7,.2,1) both}& .ih-words{animation:rise .9s .15s cubic-bezier(.2,.7,.2,1) both}}
@keyframes settle{from{transform:scale(1.04)}}
@keyframes rise{from{opacity:0;transform:translateY(16px)}}
@media (max-width:900px){
& .ih-frame{min-height:min(82svh,760px)}
& .ih--medium .ih-frame{min-height:min(66svh,620px)}
& .ih--short .ih-frame{min-height:min(50svh,460px)}
& .ih-photo--phone{display:block}
& .ih-photo--phone+.ih-photo,& .ih-has-phone .ih-photo--wide{display:none}
& .ih-copy{padding:var(--uk-space-8) 0 var(--uk-space-6)}
& .ih-art{align-items:start;padding-top:10%}
& .ih-art svg,& .ih--bottom_left .ih-art svg{width:min(560px,92%);max-height:46%}
& .ih--bottom_left .ih-art{justify-items:center}
& .ih--center .ih-copy{align-items:flex-end}
& .ih-text{font-size:var(--uk-text-md)}
& .ih-actions .uk-button{flex:1 1 100%}
& .ih-split,& .ih-split--left{grid-template-columns:minmax(0,1fr);min-height:0}
& .ih-split .ih-media{order:-1;min-height:0;aspect-ratio:4/5}
& .ih-split--left .ih-copy{order:2}
& .ih-split .ih-copy{padding:var(--uk-space-7) var(--uk-gutter) var(--uk-space-8)}
}
`;

// A line-drawn living room (sofa, framed print, arc lamp), drawn in the theme's outline color.
function RoomArt() {
  const lines = [
    'M24 252h352', 'M96 238v-50q0-14 14-14h180q14 0 14 14v50', 'M74 238v-36q0-12 12-12h10v48', 'M326 238v-36q0-12-12-12h-10v48',
    'M74 238h252', 'M92 238v12M308 238v12', 'M112 212h176', 'M150 128h100v-64h-100z', 'M162 116l24-26 18 18 12-12 22 20', 'M356 250V120q0-62-62-62', 'M270 58h48l10 22h-68z',
  ];
  return (
    <svg viewBox="0 0 400 270" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {lines.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

const pick = (v: string | undefined, allowed: string[], fallback: string) => (v && allowed.includes(v) ? v : fallback);

// The heading: the page's h1 on the home page, else an h2.
function HeroTitle({ top, children }: { top: boolean; children?: ReactNode }) {
  return top
    ? <h1 className="uk-heading uk-heading--display" style={{ margin: 0 }}>{children}</h1>
    : <h2 className="uk-heading uk-heading--display" style={{ margin: 0 }}>{children}</h2>;
}

// The screens the phone photo shows on (the styles' 900 px breakpoint), and the rest
const PHONE = '(max-width: 900px)';
const NOT_PHONE = 'not all and (max-width: 900px)';

export default function ImageHero(p: Props) {
  const layout = pick(p.layout, ['overlay', 'split'], 'overlay');
  const height = pick(p.height, ['tall', 'medium', 'short'], 'tall');
  const position = pick(p.position, ['bottom_left', 'center', 'bottom_center'], 'bottom_left');
  const fade = pick(p.fade, ['soft', 'strong', 'none'], 'soft');
  const top = p.site?.page.kind === 'home';
  const paragraphs = String(p.text ?? '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
  const own = p.image && p.image.url ? p.image : null;
  const small = p.image_phone && p.image_phone.url ? p.image_phone : null;
  const img = own ?? small;
  const phone = own ? small : null;
  // media: with a phone photo, each photo's screens (the styles hide the other there), so each screen loads only its own
  const photo = (i: Img, cls: string, sizes: string, media?: string) => (
    <div className={cls}>
      <Image image={{ url: i.url, alt: i.alt ?? '', width: i.width, height: i.height, focal: i.focal }} sizes={sizes} media={media} priority />
    </div>
  );
  // light: over a photo; banded: on the split's band, which has the colors already
  const words = (light: boolean, banded = false) => (
    <div className="ih-words" style={{ ...sectionColours(banded ? {} : { text_colour: p.text_colour || (light ? '#ffffff' : ''), accent_colour: p.accent_colour || (light ? '#ffffff' : '') }) }}>
      {p.eyebrow ? <p className="uk-eyebrow" style={{ color: light ? 'inherit' : undefined, opacity: light ? 0.86 : undefined }}>{p.eyebrow}</p> : null}
      {p.heading ? <HeroTitle top={top}>{p.heading}</HeroTitle> : null}
      {paragraphs.map((x, i) => <p key={i} className="ih-text">{x}</p>)}
      {p.primary_label || p.secondary_label ? (
        <div className="ih-actions">
          {p.primary_label ? <a className="uk-button uk-button--primary" href={p.primary_href || '/products'}>{p.primary_label}</a> : null}
          {p.secondary_label ? <a className="uk-button uk-button--secondary" href={p.secondary_href || '/categories'}>{p.secondary_label}</a> : null}
        </div>
      ) : null}
    </div>
  );
  if (layout === 'split') {
    const left = p.photo_side === 'left';
    return (
      <section className={`ih ih--${height}${phone ? ' ih-has-phone' : ''}`} style={{ ...sectionColours({ background_colour: p.background_colour, text_colour: p.text_colour, accent_colour: p.accent_colour }) }}>
        <div className={left ? 'ih-split ih-split--left' : 'ih-split'}>
          <div className="ih-copy">{words(false, true)}</div>
          <div className="ih-media">
            {phone ? photo(phone, 'ih-photo ih-photo--phone', '100vw', PHONE) : null}
            {img ? photo(img, 'ih-photo ih-photo--wide', '(max-width: 900px) 100vw, 56vw', phone ? NOT_PHONE : undefined) : <div className="ih-art"><RoomArt /></div>}
          </div>
        </div>
      </section>
    );
  }
  const shade = fade === 'none' ? undefined
    : position === 'center' ? (fade === 'strong' ? 'rgba(18,16,14,.5)' : 'rgba(18,16,14,.3)')
      : `linear-gradient(180deg, rgba(18,16,14,0) 30%, rgba(18,16,14,${fade === 'strong' ? '.72' : '.52'}) 100%)`;
  return (
    <section className={`ih ih--${height} ih--${position}${phone ? ' ih-has-phone' : ''}`}>
      <div className="ih-frame">
        {phone ? photo(phone, 'ih-photo ih-photo--phone', '100vw', PHONE) : null}
        {img ? photo(img, 'ih-photo ih-photo--wide', '100vw', phone ? NOT_PHONE : undefined) : <div className="ih-art"><RoomArt /></div>}
        {img ? <div className="ih-fade" style={{ background: shade }} /> : null}
        <div className="ih-copy">
          <Container>{words(!!img)}</Container>
        </div>
      </div>
    </section>
  );
}
