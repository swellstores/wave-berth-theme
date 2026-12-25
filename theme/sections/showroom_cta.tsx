import type { SiteInfo, Translate } from 'ui-kit';
import { AppEmbed, Container, Icon, Image, safeUrl, sectionColours, telHref } from 'ui-kit';

// A showroom or design-help band: a photo, the merchant's invitation, the showroom's address and opening hours (Swell
// keeps no hours, so they are the merchant's words), a map link, the store's own phone and email (from its settings),
// and a booking button, or an installed bookings app's widget in its place (its app id and widget name). On a phone the
// photo comes first.
export const schema = {
  label: 'Showroom and design help',
  icon: 'pin',
  fields: [
    { id: 'eyebrow', type: 'text', label: 'Eyebrow', default: 'Visit us' },
    { id: 'heading', type: 'text', label: 'Heading', default: 'See it in person' },
    { id: 'text', type: 'textarea', label: 'Text', default: 'Come and see the pieces up close, or talk to us about your room.' },
    { id: 'image', type: 'image', label: 'Photo' },
    { id: 'address', type: 'textarea', label: 'Showroom address' },
    {
      id: 'hours', type: 'list', label: 'Opening hours', max: 7,
      item: [
        { id: 'days', type: 'text', label: 'Days' },
        { id: 'time', type: 'text', label: 'Hours' },
      ],
      default: [],
    },
    { id: 'map_href', type: 'url', label: 'Map link' },
    { id: 'link_label', type: 'text', label: 'Button', default: 'Book an appointment' },
    { id: 'link_href', type: 'url', label: 'Button link', help: 'Leave empty to hide the button.' },
    { id: 'show_contact', type: 'select', label: "The store's phone and email", options: ['show', 'hide'], default: 'show' },
    { id: 'app', type: 'text', label: "Bookings app's id", help: "Its widget replaces the button." },
    { id: 'app_block', type: 'text', label: "The bookings app's widget name" },
    { id: 'layout', type: 'select', label: 'Photo side', options: ['right', 'left'], default: 'right' },
    { id: 'tone', type: 'select', label: 'Background', options: ['dark', 'muted', 'page'], default: 'dark' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

type Props = {
  t: Translate; site?: SiteInfo; eyebrow?: string; heading?: string; text?: string; image?: { url: string; alt?: string; width?: number; height?: number; focal?: { x: number; y: number } } | null;
  address?: string; hours?: { days?: string; time?: string }[]; map_href?: string; link_label?: string; link_href?: string; show_contact?: string; app?: string; app_block?: string;
  layout?: string; tone?: string; background_colour?: string; text_colour?: string; accent_colour?: string;
};

export const styles = `
& .sc{padding:0}
& .sc--muted{background:var(--uk-color-muted-bg)}
& .sc-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:stretch;min-height:min(78vh,720px)}
& .sc-grid--left .sc-media{order:-1}
& .sc-words{display:flex;flex-direction:column;justify-content:center;gap:var(--uk-space-5);padding:var(--uk-section-md) clamp(24px,6vw,96px)}
& .sc-words .uk-heading{margin:0}
& .sc-text{margin:0;max-width:32em;font-size:var(--uk-text-lg);line-height:1.6;color:var(--uk-color-text-muted)}
& .uk-tone--accent .sc-text,& .uk-tone--accent .sc-meta{color:var(--uk-color-on-accent-muted)}
& .sc-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:var(--uk-space-5);margin:0;padding:var(--uk-space-5) 0 0;border-top:1px solid var(--uk-color-line)}
& .uk-tone--accent .sc-facts{border-top-color:color-mix(in srgb,var(--uk-color-on-accent) 22%,transparent)}
& .sc-facts dt{margin:0 0 6px;font-size:var(--uk-text-xs);font-weight:700;letter-spacing:.12em;text-transform:uppercase}
& .sc-facts>div{min-width:0}
& .sc-facts dd{margin:0;overflow-wrap:anywhere;font-size:var(--uk-text-sm);line-height:1.6;white-space:pre-line}
& .sc-meta{display:block}
& .sc-links{display:flex;flex-wrap:wrap;align-items:center;gap:var(--uk-space-3) var(--uk-space-5)}
& .sc-links:empty,& .sc-words>div:empty{display:none}
& .sc-links a:not(.uk-button){display:inline-flex;align-items:center;gap:8px;font-size:var(--uk-text-sm);font-weight:600;color:inherit;text-underline-offset:4px}
& .sc-media{position:relative;min-height:360px;background:var(--uk-color-tile)}
& .sc-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
& .sc-art{position:absolute;inset:0;display:grid;place-items:end center;padding:16% 12% 0;background-color:var(--uk-color-muted-bg);background-image:radial-gradient(color-mix(in srgb,var(--uk-color-ink) 9%,transparent) .6px,transparent 1px);background-size:5px 5px;color:var(--uk-color-outline)}
& .sc-art svg{width:100%;height:auto}
@media (max-width:900px){& .sc-grid{grid-template-columns:minmax(0,1fr);min-height:0}& .sc-media{order:-1;min-height:0;aspect-ratio:4/3}& .sc-words{padding:var(--uk-space-7) var(--uk-gutter) var(--uk-space-8)}}
`;

// A line-drawn dining corner (table, chairs, pendant).
function TableArt() {
  const lines = ['M24 252h352', 'M200 20v60', 'M172 104q28-36 56 0z', 'M110 168h180', 'M126 168v82M274 168v82', 'M76 250V140', 'M76 206h36', 'M112 206v44', 'M324 250V140', 'M324 206h-36', 'M288 206v44'];
  return (
    <svg viewBox="0 0 400 270" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {lines.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

export default function ShowroomCta(p: Props) {
  const { t } = p;
  const dark = (p.tone ?? 'dark') === 'dark';
  const store = p.site?.store;
  const contact = p.show_contact !== 'hide';
  const phone = { href: contact ? telHref(store?.support_phone) : undefined, text: store?.support_phone ?? '' };
  const mail = { href: contact && store?.support_email ? safeUrl(`mailto:${store.support_email}`) : undefined, text: store?.support_email ?? '' };
  const map = { href: safeUrl(p.map_href || undefined) };
  const book = { href: safeUrl(p.link_href || undefined) };
  const hours = (p.hours ?? []).filter((h) => h && (h.days || h.time));
  const paragraphs = String(p.text ?? '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
  const button = book.href && p.link_label ? <a className={dark ? 'uk-button uk-button--inverse' : 'uk-button uk-button--primary'} href={book.href}>{p.link_label}</a> : null;
  const facts = p.address || hours.length;
  return (
    <section className={`sc${dark ? ' uk-tone--accent' : p.tone === 'muted' ? ' sc--muted' : ''}`} style={{ ...sectionColours(p, dark ? 'accent' : 'page') }}>
      <div className={p.layout === 'left' ? 'sc-grid sc-grid--left' : 'sc-grid'}>
        <div className="sc-words">
          <div>
            {p.eyebrow ? <p className="uk-eyebrow">{p.eyebrow}</p> : null}
            {p.heading ? <h2 className="uk-heading uk-heading--xl">{p.heading}</h2> : null}
          </div>
          {paragraphs.map((x, i) => <p key={i} className="sc-text">{x}</p>)}
          {facts ? (
            <dl className="sc-facts">
              {p.address && t('contact.address') ? <div><dt>{t('contact.address')}</dt><dd>{p.address}</dd></div> : null}
              {hours.length && t('contact.hours') ? (
                <div>
                  <dt>{t('contact.hours')}</dt>
                  <dd>{hours.map((h, i) => <span key={i} className="sc-meta">{[h.days, h.time].filter(Boolean).join(' · ')}</span>)}</dd>
                </div>
              ) : null}
            </dl>
          ) : null}
          <div className="sc-links">
            {p.app && p.app_block ? <AppEmbed app={p.app.trim()} block={p.app_block.trim()} minHeight={48}>{button}</AppEmbed> : button}
            {map.href && t('visit.directions') ? <a href={map.href}><Icon name="pin" size={18} />{t('visit.directions')}</a> : null}
            {phone.href ? <a href={phone.href}><Icon name="phone" size={18} />{t('visit.call', { phone: `\u2068${phone.text}\u2069` })}</a> : null}
            {mail.href && t('visit.email') ? <a href={mail.href}><Icon name="mail" size={18} />{t('visit.email')}</a> : null}
          </div>
        </div>
        <div className="sc-media">
          {p.image?.url ? (
            <Image image={{ url: p.image.url, alt: p.image.alt ?? '', width: p.image.width, height: p.image.height, focal: p.image.focal }} sizes="(max-width: 900px) 100vw, 50vw" />
          ) : <div className="sc-art"><TableArt /></div>}
        </div>
      </div>
    </section>
  );
}
