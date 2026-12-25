import type { Translate } from 'ui-kit';
import { Container, Icon, Image, sectionColours } from 'ui-kit';

// A photo beside the merchant's words: how the pieces are made, the materials, a trade program or a design service.
// Up to four short points with icons (the merchant's own claims, e.g. certified timber or a long warranty) and a link.
// Without a photo, a line-drawn armchair stands in. On a phone the photo comes first.
export const schema = {
  label: 'Story with photo',
  icon: 'image',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow', default: 'About us' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'Our story' },
    { id: 'text', type: 'textarea', label: 'Text', default: 'Learn more about who we are and what we make.' },
    { id: 'image', type: 'image', label: 'Photo' },
    { id: 'shape', type: 'select', label: 'Photo shape', options: ['portrait', 'square', 'landscape'], default: 'portrait' },
    { id: 'layout', type: 'select', label: 'Photo side', options: ['left', 'right'], default: 'left' },
    {
      id: 'points', type: 'list', label: 'Points', help: 'Your own claims.', max: 4,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['leaf', 'shield', 'ruler', 'truck', 'return', 'clock', 'sparkle', 'heart', 'globe', 'check'], default: 'check' },
        { id: 'title', type: 'text', label: 'Title' },
        { id: 'text', type: 'text', label: 'Text' },
      ],
      default: [],
    },
    { id: 'link_label', type: 'text', label: 'Link label' },
    { id: 'link_href', type: 'url', label: 'Link' },
    { id: 'tone', type: 'select', label: 'Background', options: ['page', 'muted', 'dark'], default: 'muted' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

type Props = {
  t: Translate; eyebrow?: string; heading?: string; text?: string; image?: { url: string; alt?: string; width?: number; height?: number; focal?: { x: number; y: number } } | null;
  shape?: string; layout?: string; points?: { icon?: string; title?: string; text?: string }[]; link_label?: string; link_href?: string; tone?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

export const styles = `
& .ss{padding:var(--uk-section-md) 0}
& .ss--muted{background:var(--uk-color-muted-bg)}
& .ss-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(32px,7vw,120px);align-items:center}
& .ss-grid--right .ss-media{order:2}
& .ss-media{position:relative;overflow:hidden;border-radius:var(--uk-radius-image,var(--uk-radius-md));background:var(--uk-color-tile);aspect-ratio:4/5}
& .ss--square .ss-media{aspect-ratio:1/1}
& .ss--landscape .ss-media{aspect-ratio:4/3}
& .ss-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
& .ss-art{position:absolute;inset:0;display:grid;place-items:end center;padding:14% 10% 0;background-color:var(--uk-color-surface);background-image:radial-gradient(color-mix(in srgb,var(--uk-color-ink) 9%,transparent) .6px,transparent 1px);background-size:5px 5px;color:var(--uk-color-outline)}
& .ss-art svg{width:100%;height:auto}
& .ss-words{max-width:560px}
& .ss-words .uk-heading{margin:0}
& .ss-text{margin:var(--uk-space-4) 0 0;font-size:var(--uk-text-lg);line-height:1.6;color:var(--uk-color-text-muted)}
& .uk-tone--accent .ss-text{color:var(--uk-color-on-accent-muted)}
& .ss-points{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--uk-space-5);margin:var(--uk-space-7) 0 0;padding:var(--uk-space-6) 0 0;list-style:none;border-top:1px solid var(--uk-color-line)}
& .uk-tone--accent .ss-points{border-top-color:color-mix(in srgb,var(--uk-color-on-accent) 22%,transparent)}
& .ss-point{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;overflow-wrap:anywhere;font-size:var(--uk-text-sm)}
& .ss-point .uk-icon{color:var(--uk-color-accent-text,var(--uk-color-accent))}
& .uk-tone--accent .ss-point .uk-icon{color:var(--uk-color-on-accent)}
& .ss-point strong{font-weight:600;color:var(--uk-color-heading)}
& .uk-tone--accent .ss-point strong{color:var(--uk-color-on-accent)}
& .ss-point span{color:var(--uk-color-text-muted)}
& .uk-tone--accent .ss-point span{color:var(--uk-color-on-accent-muted)}
& .ss-link{display:inline-block;margin-top:var(--uk-space-6)}
& .uk-tone--accent .ss-link{color:var(--uk-color-on-accent)}
@media (max-width:900px){& .ss{padding:var(--uk-section-sm) 0}& .ss-grid{grid-template-columns:minmax(0,1fr);gap:var(--uk-space-6)}& .ss-grid--right .ss-media{order:0}& .ss-points{grid-template-columns:minmax(0,1fr)}}
`;

// A line-drawn reading corner (armchair, plant, floor lamp).
function ChairArt() {
  const lines = ['M24 252h352', 'M120 236v-80q0-16 16-16h88q16 0 16 16v80', 'M104 236v-48q0-10 10-10h14v58', 'M256 236v-48q0-10-10-10h-14v58', 'M104 236h152', 'M116 236v14M244 236v14', 'M296 250l8-40h40l8 40z', 'M324 210q-4-34 20-58', 'M324 210q-20-24-44-22', 'M324 210q14-30 40-34', 'M70 250V96', 'M48 96h44l-8-32h-28z', 'M56 250h28'];
  return (
    <svg viewBox="0 0 400 270" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {lines.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

const ICONS = ['leaf', 'shield', 'ruler', 'truck', 'return', 'clock', 'sparkle', 'heart', 'globe', 'check'] as const;
type IconName = (typeof ICONS)[number];
const iconOf = (v: string | undefined): IconName => ICONS.find((x) => x === v) ?? 'check';

export default function StorySplit(p: Props) {
  const shape = p.shape === 'square' || p.shape === 'landscape' ? p.shape : 'portrait';
  const dark = p.tone === 'dark';
  const paragraphs = String(p.text ?? '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
  const points = (p.points ?? []).filter((x) => x && (x.title || x.text));
  if (!p.heading && !paragraphs.length && !p.image?.url && !points.length) return null;
  return (
    <section className={`ss ss--${shape}${p.tone === 'muted' ? ' ss--muted' : ''}${dark ? ' uk-tone--accent' : ''}`} style={{ ...sectionColours(p, dark ? 'accent' : 'page') }}>
      <Container>
        <div className={p.layout === 'right' ? 'ss-grid ss-grid--right' : 'ss-grid'}>
          <div className="ss-media">
            {p.image?.url ? (
              <Image image={{ url: p.image.url, alt: p.image.alt ?? '', width: p.image.width, height: p.image.height, focal: p.image.focal }} sizes="(max-width: 900px) 100vw, 50vw" />
            ) : <div className="ss-art"><ChairArt /></div>}
          </div>
          <div className="ss-words">
            {p.eyebrow ? <p className="uk-eyebrow">{p.eyebrow}</p> : null}
            {p.heading ? <h2 className="uk-heading uk-heading--lg">{p.heading}</h2> : null}
            {paragraphs.map((x, i) => <p key={i} className="ss-text">{x}</p>)}
            {points.length ? (
              <ul className="ss-points">
                {points.map((x, i) => (
                  <li key={i} className="ss-point">
                    <Icon name={iconOf(x.icon)} size={22} />
                    {x.title ? <strong>{x.title}</strong> : null}
                    {x.text ? <span>{x.text}</span> : null}
                  </li>
                ))}
              </ul>
            ) : null}
            {p.link_label ? <a className="uk-link ss-link" href={p.link_href || '/'}>{p.link_label}</a> : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
