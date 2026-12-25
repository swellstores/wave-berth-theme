import type { Translate } from 'ui-kit';
import { Container, Icon, safeUrl, sectionColours } from 'ui-kit';

// A short delivery note in the merchant's words, for the cart page (large pieces often ship separately, by appointment
// or with longer lead times), with an optional link to a delivery page. Nothing without words.
export const schema = {
  label: 'Delivery note',
  icon: 'truck',
  fields: [
    { id: 'heading', type: 'text', label: 'Heading', default: 'Delivery' },
    { id: 'text', type: 'textarea', label: 'Text', default: 'Delivery options and costs are shown at checkout. Lead times for each piece are on its page.' },
    { id: 'icon', type: 'select', label: 'Icon', options: ['truck', 'box', 'clock', 'ruler', 'chat'], default: 'truck' },
    { id: 'link_label', type: 'text', label: 'Link label' },
    { id: 'link_href', type: 'url', label: 'Link' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

type Props = { t: Translate; heading?: string; text?: string; icon?: string; link_label?: string; link_href?: string; background_colour?: string; text_colour?: string };

export const styles = `
& .dn{padding:0 0 var(--uk-section-sm)}
& .dn--own{padding-top:var(--uk-section-sm)}
& .dn-box{display:grid;grid-template-columns:28px minmax(0,1fr);gap:6px 16px;max-width:760px;padding:var(--uk-space-5);border-radius:var(--uk-radius-md);background:var(--uk-color-muted-bg);font-size:var(--uk-text-sm)}
& .dn-box .uk-icon{grid-row:span 3;color:var(--uk-color-accent-text,var(--uk-color-accent))}
& .dn-title{margin:0;font-weight:600;color:var(--uk-color-heading)}
& .dn-text{margin:0;color:var(--uk-color-text-muted)}
& .dn-box a{justify-self:start;color:var(--uk-color-ink);font-weight:600;text-underline-offset:3px}
`;

const ICONS = ['truck', 'box', 'clock', 'ruler', 'chat'] as const;

export default function DeliveryNote(p: Props) {
  const paragraphs = String(p.text ?? '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
  if (!p.heading && !paragraphs.length) return null;
  const to = { href: safeUrl(p.link_href || undefined) };
  return (
    <section className={p.background_colour ? 'dn dn--own' : 'dn'} style={{ ...sectionColours(p) }}>
      <Container>
        <div className="dn-box">
          <Icon name={ICONS.find((x) => x === p.icon) ?? 'truck'} size={22} />
          {p.heading ? <p className="dn-title">{p.heading}</p> : null}
          {paragraphs.map((x, i) => <p key={i} className="dn-text">{x}</p>)}
          {to.href && p.link_label ? <a href={to.href}>{p.link_label}</a> : null}
        </div>
      </Container>
    </section>
  );
}
