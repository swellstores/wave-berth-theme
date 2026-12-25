import type { SiteInfo, Translate } from 'ui-kit';
import { Icon, safeUrl, telHref } from 'ui-kit';

// A product section's block: who to ask for help, the store's phone and email as links. Nothing without either.
export const schema = { label: 'Help line', icon: 'mail', fields: [] } as const;

type Props = { t: Translate; site?: SiteInfo };

export default function HelpLine({ t, site }: Props) {
  const phone = { href: telHref(site?.store.support_phone), text: site?.store.support_phone ?? '' };
  const mail = { href: site?.store.support_email ? safeUrl(`mailto:${site.store.support_email}`) : undefined };
  if ((!phone.href && !mail.href) || !t('visit.help')) return null;
  return (
    <p className="ps-help">
      <Icon name="chat" size={18} />
      <span>{t('visit.help')}</span>
      {phone.href ? <a href={phone.href}>{t('visit.call', { phone: `\u2068${phone.text}\u2069` })}</a> : null}
      {mail.href && t('visit.email') ? <a href={mail.href}>{t('visit.email')}</a> : null}
    </p>
  );
}
