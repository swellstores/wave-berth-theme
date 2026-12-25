import type { ReactNode } from 'react';
import type { IconName, SiteInfo, Translate } from 'ui-kit';
import { Container, countryNames, Icon, PaymentIcons, paymentMarks, safeUrl, sectionColours, telHref } from 'ui-kit';

// A quiet row of service points above the footer, built from what the store's settings hold, so every point is true:
// where it delivers (its shipping countries), its refund policy, how to reach it (its support phone and email) and how
// shoppers can pay (its payment methods, as their brands' logos: ui-kit PaymentIcons, never their names); each only
// when Swell holds it. Then the merchant's own points (a trial period, a warranty, a trade program), in their words.
// Nothing without any. Six, seven or eight stand in two even rows on a wide screen, never one alone under five.
export const schema = {
  label: 'Service points',
  icon: 'shield',
  fields: [
    { id: 'auto', type: 'select', label: "Points from the store's settings", options: ['show', 'hide'], default: 'show' },
    {
      id: 'items', type: 'list', label: 'Your own points', max: 4,
      item: [
        { id: 'icon', type: 'select', label: 'Icon', options: ['truck', 'return', 'shield', 'clock', 'leaf', 'ruler', 'heart', 'sparkle', 'chat', 'gift'], default: 'shield' },
        { id: 'title', type: 'text', label: 'Title' },
        { id: 'text', type: 'text', label: 'Text' },
        { id: 'link_href', type: 'url', label: 'Link' },
      ],
      default: [],
    },
    { id: 'tone', type: 'select', label: 'Background', options: ['muted', 'page'], default: 'muted' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

type Props = {
  t: Translate; site?: SiteInfo; auto?: string; items?: { icon?: string; title?: string; text?: string; link_href?: string }[]; tone?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

export const styles = `
& .sp{padding:var(--uk-space-7) 0;border-top:1px solid var(--uk-color-line)}
& .sp--muted{background:var(--uk-color-muted-bg);border-top:0}
& .sp-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:var(--uk-space-5) var(--uk-space-6);margin:0;padding:0;list-style:none}
@media (min-width:1072px){& .sp-list:has(>:nth-child(6):last-child){grid-template-columns:repeat(3,minmax(0,1fr))}& .sp-list:has(>:nth-child(7)){grid-template-columns:repeat(4,minmax(0,1fr))}}
& .sp-item{display:grid;grid-template-columns:28px minmax(0,1fr);gap:4px 14px;align-items:start;align-content:start;font-size:var(--uk-text-sm);overflow-wrap:anywhere}
& .sp-item .uk-icon{grid-row:span 2;margin-top:1px;color:var(--uk-color-accent-text,var(--uk-color-accent))}
& .sp-title{font-weight:600;color:var(--uk-color-heading)}
& .sp-title a{color:inherit;text-underline-offset:3px}
& .sp-text{color:var(--uk-color-text-muted)}
& .sp-text a{color:inherit;text-underline-offset:3px}
& .sp-text a:hover{color:var(--uk-color-ink)}
@media (min-width:701px) and (max-width:1071px){& .sp-list:has(>:nth-child(4):last-child){grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:700px){& .sp{padding:var(--uk-space-6) 0}& .sp-list{grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--uk-space-5) var(--uk-space-4)}& .sp-item{grid-template-columns:minmax(0,1fr);gap:6px}& .sp-item .uk-icon{grid-row:auto}}
`;

const ICONS = ['truck', 'return', 'shield', 'clock', 'leaf', 'ruler', 'heart', 'sparkle', 'chat', 'gift'] as const;
const iconOf = (v: string | undefined) => ICONS.find((x) => x === v) ?? 'shield';
type Point = { key: string; icon: IconName; title: ReactNode; text: ReactNode };

export default function ServicePoints(p: Props) {
  const { t } = p;
  const store = p.site?.store;
  const points: Point[] = [];
  if (p.auto !== 'hide' && store && !store.missing) {
    const countries = store.countries ?? [];
    if (countries.length && t('service.shipping')) {
      const text = countries.length === 1 ? t('service.ships_within', { country: countryNames(p.site?.locale)(countries[0]) }) : t('service.ships_to', { count: countries.length });
      if (text) points.push({ key: 'ship', icon: 'truck', title: t('service.shipping'), text });
    }
    const refund = { href: safeUrl((store.policies ?? []).find((x) => x.id === 'refund')?.url) };
    if (refund.href && t('service.returns') && t('service.returns_link')) points.push({ key: 'refund', icon: 'return', title: t('service.returns'), text: <a href={refund.href}>{t('service.returns_link')}</a> });
    const phone = { href: telHref(store.support_phone), text: store.support_phone ?? '' };
    const mail = { href: store.support_email ? safeUrl(`mailto:${store.support_email}`) : undefined, text: store.support_email ?? '' };
    if ((phone.href || mail.href) && t('service.help')) {
      points.push({
        key: 'help', icon: 'chat', title: t('service.help'),
        text: <>{phone.href ? <a href={phone.href}><bdi>{phone.text}</bdi></a> : null}{phone.href && mail.href ? ' · ' : null}{mail.href ? <a href={mail.href}><bdi>{mail.text}</bdi></a> : null}</>,
      });
    }
    // the payment methods as logos, only when one of them has a logo
    if (paymentMarks(store.payment_methods).length && t('service.secure')) {
      points.push({ key: 'pay', icon: 'shield', title: t('service.secure'), text: <PaymentIcons methods={store.payment_methods} label={t('footer.payment_methods')} /> });
    }
  }
  for (const [i, x] of (p.items ?? []).entries()) {
    if (!x || !(x.title || x.text)) continue;
    const to = { href: safeUrl(x.link_href || undefined) };
    const title = to.href && x.title && !x.text ? <a href={to.href}>{x.title}</a> : x.title ?? ''; // no text: its title is the link
    points.push({ key: `own${i}`, icon: iconOf(x.icon), title, text: to.href && x.text ? <a href={to.href}>{x.text}</a> : x.text ?? '' });
  }
  if (!points.length) return null;
  return (
    <section className={`sp${p.tone === 'page' ? '' : ' sp--muted'}`} aria-label={t('service.label') || undefined} style={{ ...sectionColours(p) }}>
      <Container>
        <ul className="sp-list">
          {points.map((x) => (
            <li key={x.key} className="sp-item">
              <Icon name={x.icon} size={22} />
              {x.title ? <span className="sp-title">{x.title}</span> : null}
              {x.text ? <div className="sp-text">{x.text}</div> : null}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
