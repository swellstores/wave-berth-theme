import type { SectionContext } from 'ui-kit';
import { AppEmbed, safeUrl, sectionProduct } from 'ui-kit';

// A product section's block: how to pay over time, only the merchant's own words (and a link), or an installed payment
// app's widget given the selected price (the words are what shows without it). Never invented: nothing when neither is
// set.
export const schema = {
  label: 'Pay over time',
  icon: 'text',
  fields: [
    { id: 'text', type: 'text', label: 'Your words', help: 'Shown only when set.' },
    { id: 'link_label', type: 'text', label: 'Link label' },
    { id: 'href', type: 'url', label: 'Link' },
    { id: 'app', type: 'text', label: 'Payment app\'s id', help: 'Its widget shows here.' },
    { id: 'block', type: 'text', label: 'The app\'s widget name' },
  ],
} as const;

type Props = { section?: SectionContext; text?: string; link_label?: string; href?: string; app?: string; block?: string };

export default function PayOverTime({ section, text, link_label, href, app, block }: Props) {
  const item = sectionProduct(section);
  if (!item) return null;
  const fin = { href: safeUrl(href || undefined) };
  const words = text ? (
    <p className="ps-fin">
      {text}
      {fin.href && link_label ? <>{' '}<a href={fin.href}>{link_label}</a></> : null}
    </p>
  ) : null;
  const price = item.selected ? item.selected.price : item.price;
  if (app && block && price) {
    return <AppEmbed app={app.trim()} block={block.trim()} props={{ amount: price.amount, currency: price.currency, product_id: item.id }} minHeight={22}>{words}</AppEmbed>;
  }
  return words;
}
