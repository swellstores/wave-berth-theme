import { useId } from 'react';
import type { ReactNode } from 'react';
import { CartLink, Container, Icon, Image, Notice, safeUrl, sectionColours } from 'ui-kit';
import type { MenuData, MenuItem, SiteInfo, Translate } from 'ui-kit';

// The header: the logo, the store's menu (Swell's menu editor, up to 3 levels), search, account and cart. A top item
// with children opens a full-width panel: "Shop all" for the item, its children as columns (a child with children heads
// its own links) and, when this section has one for that item, a photo tile (a room, a collection, a sale). Panels are
// <details> sharing one name (one open at a time; keyboard and no-script friendly) and open on hover too where the
// browser can. Search opens a wide search row with suggestions as you type. On a phone the menu button opens the menu as
// a full-width drawer with each item's children folded under it. Unless the theme setting sticky_header is off, it stays
// at the top while the page scrolls (with ui-kit's uk-header-sticky marker, so other sticky pieces and anchors clear it
// through --uk-header-sticky). over_hero: on the home page only, the header lies over the first section (a
// full-width photo) with light words and scrolls away with it. #main-content, after the header and before a failed
// action's notice, is where the platform's skip link goes.
export const schema = {
  label: 'Header with menu panels',
  icon: 'menu',
  fields: [
    { id: 'menu', type: 'menu', label: 'Menu', default: 'main_menu' },
    { id: 'layout', type: 'select', label: 'Logo', options: ['left', 'center'], default: 'left' },
    { id: 'over_hero', type: 'select', label: "Over the home page's first section", help: "The first section should be a full-width photo.", options: ['no', 'yes'], default: 'no' },
    {
      id: 'promos', type: 'list', label: 'Photo tiles in menu panels', max: 8,
      item: [
        { id: 'item', type: 'text', label: 'Under the menu item named' },
        { id: 'image', type: 'image', label: 'Photo' },
        { id: 'heading', type: 'text', label: 'Heading' },
        { id: 'link_label', type: 'text', label: 'Link label' },
        { id: 'link_href', type: 'url', label: 'Link' },
      ],
      default: [],
    },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

type Promo = { item?: string; image?: { url: string; alt?: string; width?: number; height?: number; focal?: { x: number; y: number } } | null; heading?: string; link_label?: string; link_href?: string };
type Props = {
  t: Translate; site?: SiteInfo; menu?: MenuData | null; layout?: string; over_hero?: string; promos?: Promo[];
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

export const styles = `
&:has(.mh--sticky){position:sticky;top:0;z-index:60}
&:has(.mh--over){position:relative;z-index:60;height:0}
& .mh{position:relative;--mh-ink:var(--uk-color-ink);--mh-heading:var(--uk-color-heading);--mh-muted:var(--uk-color-text-muted);--mh-outline:var(--uk-color-outline);background:var(--uk-color-bg);border-bottom:1px solid var(--uk-color-line)}
& .mh--over{position:absolute;top:0;left:0;right:0;background:transparent;border-bottom-color:transparent}
& .mh-row{display:flex;align-items:center;gap:clamp(12px,2.2vw,40px);min-height:76px}
& .mh-logo{flex:none;display:block;max-width:240px;overflow:hidden;font-family:var(--uk-font-heading);font-size:clamp(22px,5.4vw,30px);line-height:1.1;letter-spacing:.01em;white-space:nowrap;text-overflow:ellipsis;color:var(--uk-color-heading);text-decoration:none}
& .mh-logo img{display:block;max-width:100%;max-height:56px;object-fit:contain;object-position:calc(50% - 50% * var(--uk-dir, 1)) center}
& .mh-nav{flex:1;min-width:0}
& .mh-list{display:flex;flex-wrap:wrap;align-items:center;column-gap:clamp(18px,2vw,34px);margin:0;padding:0;list-style:none}
& .mh-top>a,& .mh-top>span,& .mh-item>summary{display:inline-flex;align-items:center;gap:6px;min-height:76px;font-size:var(--uk-text-sm);font-weight:500;letter-spacing:.01em;color:var(--uk-color-ink);text-decoration:none;cursor:pointer;list-style:none;box-shadow:inset 0 -2px 0 transparent}
& .mh-item>summary::-webkit-details-marker,& .mh-icon::-webkit-details-marker,& .mh-acc>summary::-webkit-details-marker{display:none}
& .mh-item[open]>summary,& .mh-item>summary.is-active,& .mh-top>a[aria-current]{box-shadow:inset 0 -2px 0 currentColor}
& .mh-item[open]>summary .uk-icon,& .mh-acc[open]>summary .uk-icon{transform:rotate(180deg)}
& .mh-panel,& .mh-search-panel,& .mh-drawer{--uk-color-ink:var(--mh-ink);--uk-color-heading:var(--mh-heading);--uk-color-text-muted:var(--mh-muted);--uk-color-outline:var(--mh-outline);color:var(--mh-ink)}
& .mh-panel,& .mh-search-panel{position:absolute;left:0;right:0;top:100%;z-index:5;background:var(--uk-color-bg);border-top:1px solid var(--uk-color-line);border-bottom:1px solid var(--uk-color-line);box-shadow:0 30px 40px -30px color-mix(in srgb,var(--uk-color-ink) 30%,transparent)}
& .mh-panel{padding:var(--uk-space-6) 0 var(--uk-space-7)}
& .mh-search-panel{padding:var(--uk-space-5) 0}
& .mh-panel-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(220px,300px);gap:var(--uk-space-7);align-items:start}
& .mh-panel-grid:not(:has(.mh-promo)){grid-template-columns:minmax(0,1fr)}
& .mh-cols{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:var(--uk-space-5) var(--uk-space-6)}
& .mh-all{grid-column:1/-1;display:inline-flex;align-items:center;gap:8px;justify-self:start;font-size:var(--uk-text-sm);font-weight:600;color:var(--uk-color-ink);text-decoration:none}
& .mh-col{display:grid;gap:10px;align-content:start}
& .mh-col ul{display:grid;gap:8px;margin:0;padding:0;list-style:none}
& .mh-link{font-size:var(--uk-text-sm);line-height:1.4;color:var(--uk-color-text-muted);text-decoration:none}
& .mh-link:hover,& .mh-link[aria-current]{color:var(--uk-color-ink)}
& .mh-link--head{font-family:var(--uk-font-heading);font-size:var(--uk-heading-sm);line-height:1.2;color:var(--uk-color-heading)}
& .mh-promo{display:grid;gap:var(--uk-space-3);color:inherit;text-decoration:none}
& .mh-promo .uk-media{aspect-ratio:1/1}
& .mh-promo-title{font-family:var(--uk-font-heading);font-size:var(--uk-heading-sm);line-height:1.2;color:var(--uk-color-heading)}
& .mh-tools{display:flex;align-items:center;gap:2px;margin-inline-start:auto}
& .mh-icon{display:inline-grid;place-items:center;width:42px;height:42px;border-radius:50%;color:var(--uk-color-ink);cursor:pointer;list-style:none}
& .mh-icon:hover{background:color-mix(in srgb,var(--uk-color-ink) 7%,transparent)}
& .mh-search-form{display:flex;align-items:center;gap:12px;max-width:780px;margin:0 auto;padding:6px;padding-inline-start:18px;border:1px solid var(--uk-color-line-strong);border-radius:var(--uk-radius-pill);background:var(--uk-color-surface);color:var(--uk-color-text-muted)}
& .mh-search-form input{flex:1;min-width:0;min-height:44px;border:0;background:transparent;font:inherit;font-size:var(--uk-text-lg);color:var(--uk-color-ink)}
& .mh-search-form input:focus{outline:0}
& .mh-phone{display:none}
@media (min-width:1000px){& .mh-lead{display:none}}
& .mh-drawer{position:absolute;left:0;right:0;top:100%;z-index:5;max-height:calc(100svh - 64px);overflow:auto;padding:var(--uk-space-3) var(--uk-gutter) var(--uk-space-7);background:var(--uk-color-bg);border-top:1px solid var(--uk-color-line);box-shadow:0 30px 40px -30px color-mix(in srgb,var(--uk-color-ink) 30%,transparent)}
& .mh-drawer>ul{margin:0;padding:0;list-style:none}
& .mh-drawer>ul>li{border-bottom:1px solid var(--uk-color-line)}
& .mh-drawer-top,& .mh-acc>summary{display:flex;align-items:center;justify-content:space-between;min-height:60px;font-family:var(--uk-font-heading);font-size:var(--uk-heading-sm);color:var(--uk-color-heading);text-decoration:none;cursor:pointer;list-style:none}
& .mh-acc ul{display:grid;gap:12px;margin:0;padding:0 0 var(--uk-space-5);padding-inline-start:var(--uk-space-3);list-style:none}
& .mh-acc ul ul{padding:10px 0 0;padding-inline-start:var(--uk-space-4)}
& .mh-drawer-foot{display:flex;flex-wrap:wrap;gap:var(--uk-space-4);margin-top:var(--uk-space-5)}
& .mh-drawer-foot a{display:inline-flex;align-items:center;gap:8px;font-size:var(--uk-text-sm);color:var(--uk-color-ink);text-decoration:none}
& .mh--center .mh-row{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);grid-template-areas:"lead logo tools" "nav nav nav";column-gap:24px}
& .mh--center .mh-logo{grid-area:logo;text-align:center}
& .mh--center .mh-logo img{object-position:center}
& .mh--center .mh-lead{grid-area:lead}
& .mh--center .mh-tools{grid-area:tools}
& .mh--center .mh-nav{grid-area:nav}
& .mh--center .mh-list{justify-content:center}
& .mh--center .mh-top>a,& .mh--center .mh-item>summary{min-height:52px}
@media (prefers-reduced-motion:no-preference){& .mh-panel,& .mh-search-panel,& .mh-drawer{animation:open .22s ease-out}& .uk-icon{transition:transform .2s}}
@keyframes open{from{opacity:0;transform:translateY(-6px)}}
@media (hover:hover) and (min-width:1000px){@supports selector(::details-content){& .mh-item:hover::details-content{content-visibility:visible}& .mh-item:hover>summary{box-shadow:inset 0 -2px 0 currentColor}}}
@media (max-width:999px){
& .mh-row,& .mh--center .mh-row{display:flex;min-height:64px;gap:4px}
& .mh-nav,& .mh-account{display:none}
& .mh-phone{display:block}
& .mh-logo,& .mh--center .mh-logo{flex:1;min-width:0;max-width:none;text-align:center}
& .mh-logo img,& .mh--center .mh-logo img{margin:0 auto;max-height:44px;object-position:center}
& .mh-lead{order:-1}
& .mh-tools{margin-inline-start:0}
& .mh-search-form input{font-size:var(--uk-text-md)}
& .mh-search-form .uk-button{display:none}
}
`;

const named = (i: MenuItem | null | undefined): i is MenuItem => !!i && typeof i.name === 'string' && i.name !== '';
const kids = (i: MenuItem) => (Array.isArray(i.items) ? i.items.filter(named) : []);
const key = (s: string | undefined) => (s ?? '').trim().toLowerCase();

// A menu link (a heading or column without a URL is text), in a new tab when the merchant set it so.
function MenuLink({ item, className }: { item: MenuItem; className: string }) {
  const to = { href: safeUrl(item.url ?? undefined), blank: item.target === '_blank' };
  if (!to.href) return <span className={className}>{item.name}</span>;
  return <a className={className} href={to.href} target={to.blank ? '_blank' : undefined} rel={to.blank ? 'noopener' : undefined} aria-current={item.current ? 'page' : undefined}>{item.name}</a>;
}

// A top item's panel contents: Shop all, the children as columns, the photo tile.
function Panel({ item, promo, all }: { item: MenuItem; promo: Promo | null; all: string }) {
  const own = { href: safeUrl(item.url ?? undefined) };
  const tile = { href: safeUrl(promo?.link_href || undefined) };
  return (
    <div className="mh-panel-grid">
      <div className="mh-cols">
        {own.href && all ? <a className="mh-all" href={own.href}>{all}<Icon name="arrow" size={16} /></a> : null}
        {kids(item).map((child, i) => (
          <div key={i} className="mh-col">
            <MenuLink item={child} className={kids(child).length ? 'mh-link mh-link--head' : 'mh-link'} />
            {kids(child).length ? <ul>{kids(child).map((g, j) => <li key={j}><MenuLink item={g} className="mh-link" /></li>)}</ul> : null}
          </div>
        ))}
      </div>
      {promo ? (
        <a className="mh-promo" href={tile.href ?? own.href ?? '/products'}>
          {promo.image?.url ? <span className="uk-media"><Image image={{ url: promo.image.url, alt: promo.image.alt ?? '', width: promo.image.width, height: promo.image.height, focal: promo.image.focal }} sizes="300px" /></span> : null}
          {promo.heading ? <span className="mh-promo-title">{promo.heading}</span> : null}
          {promo.link_label ? <span className="uk-link" style={{ justifySelf: 'start' }}>{promo.link_label}</span> : null}
        </a>
      ) : null}
    </div>
  );
}

// The phone drawer's list: an item with children folds them (and its own link first) under it.
function DrawerItem({ item, group, all }: { item: MenuItem; group: string; all: string }): ReactNode {
  if (!kids(item).length) return <MenuLink item={item} className="mh-drawer-top" />;
  const own = { href: safeUrl(item.url ?? undefined) };
  return (
    <details className="mh-acc" name={group}>
      <summary>{item.name}<Icon name="chevron" size={18} /></summary>
      <ul>
        {own.href && all ? <li><a className="mh-link" href={own.href} style={{ fontWeight: 600, color: 'var(--uk-color-ink)' }}>{all}</a></li> : null}
        {kids(item).map((child, i) => (
          <li key={i}>
            <MenuLink item={child} className="mh-link" />
            {kids(child).length ? <ul>{kids(child).map((g, j) => <li key={j}><MenuLink item={g} className="mh-link" /></li>)}</ul> : null}
          </li>
        ))}
      </ul>
    </details>
  );
}

export default function MegaHeader({ t, site, menu, layout, over_hero, promos = [], ...colours }: Props) {
  const id = useId();
  const name = site?.store.name ?? '';
  const logo = site?.brand.logo ?? null;
  const width = site?.brand.logo_width ?? null;
  const items = (menu?.items ?? []).filter(named);
  const over = over_hero === 'yes' && site?.page.kind === 'home';
  // the theme setting (on unless set to false; without theme settings in the site data, on)
  const sticky = site?.theme_settings?.sticky_header !== false;
  const centered = layout === 'center';
  const account = site?.store.accounts !== 'disabled';
  const notice = site?.notice;
  const failed = !!t('errors.try_again') && (notice?.code === 'invalid' || notice?.code === 'unavailable');
  const promoFor = (item: MenuItem) => promos.find((pr) => pr && key(pr.item) === key(item.name) && (pr.image?.url || pr.heading)) ?? null;
  // the store's CDN resizes: twice the shown width, for sharp screens; the upload's own size, when known, for its shape
  const mark = logo ? {
    src: logo.url.startsWith('https://cdn.swell.store/') && !logo.url.includes('?') ? `${logo.url}?width=${(width ?? 160) * 2}` : logo.url,
    alt: logo.alt || name || t('navigation.home') || 'Home',
    w: logo.width && logo.height ? (width ?? Math.round((40 * logo.width) / logo.height)) : width ?? undefined,
    h: logo.width && logo.height ? (width ? Math.round((width * logo.height) / logo.width) : 40) : undefined,
  } : null;
  const group = `${id}-h`;
  // "Shop all Sofas"; "Shop all" for an item whose name the words already say (Shop)
  const every = t('menu.shop_all', { name: '' }).trim();
  const shopAll = (item: MenuItem) => (` ${every} `.toLowerCase().includes(` ${item.name.toLowerCase()} `) ? every : t('menu.shop_all', { name: item.name }));
  return (
    <>
      <header
        className={`mh${over ? ' mh--over' : sticky ? ' mh--sticky uk-header-sticky' : ''}${centered ? ' mh--center' : ''}`}
        style={{ ...sectionColours(over ? {} : colours), background: over ? 'linear-gradient(180deg, rgba(18, 16, 14, 0.45), rgba(18, 16, 14, 0))' : undefined }}
      >
        <Container>
          <div className="mh-row" style={{ ...sectionColours(over ? { text_colour: colours.text_colour || '#ffffff' } : {}), '--uk-color-outline': over ? 'rgba(255, 255, 255, 0.6)' : undefined }}>
            <div className="mh-lead">
              <details className="mh-phone" name={group}>
                <summary className="mh-icon" aria-label={t('navigation.menu') || 'Menu'}><Icon name="menu" size={22} /></summary>
                <nav className="mh-drawer" aria-label={t('navigation.menu') || 'Menu'}>
                  <ul>{items.map((item, i) => <li key={i}><DrawerItem item={item} group={`${id}-a`} all={shopAll(item)} /></li>)}</ul>
                  <div className="mh-drawer-foot">
                    {account ? <a href="/account"><Icon name="user" size={18} />{t('account.title')}</a> : null}
                  </div>
                </nav>
              </details>
            </div>
            {mark || name ? (
              <a className="mh-logo" href="/">
                {mark ? <img src={mark.src} alt={mark.alt} width={mark.w} height={mark.h} style={{ width: mark.w ?? 'auto', height: mark.w ? 'auto' : 40 }} /> : name}
              </a>
            ) : null}
            {items.length ? (
              <nav className="mh-nav" aria-label={t('navigation.menu') || 'Menu'}>
                <ul className="mh-list">
                  {items.map((item, i) => (kids(item).length ? (
                    <li key={i} className="mh-top">
                      <details className="mh-item" name={group}>
                        <summary className={item.active ? 'is-active' : undefined}>{item.name}<Icon name="chevron" size={14} /></summary>
                        <div className="mh-panel"><Container><Panel item={item} promo={promoFor(item)} all={shopAll(item)} /></Container></div>
                      </details>
                    </li>
                  ) : (
                    <li key={i} className="mh-top"><MenuLink item={item} className="mh-top-link" /></li>
                  )))}
                </ul>
              </nav>
            ) : null}
            <div className="mh-tools">
              <details className="mh-search" name={group}>
                <summary className="mh-icon" aria-label={t('search.search') || 'Search'}><Icon name="search" size={20} /></summary>
                <div className="mh-search-panel">
                  <Container>
                    <form className="mh-search-form uk-focus-within" action="/search" role="search">
                      <Icon name="search" size={20} />
                      <input type="search" name="q" aria-label={t('search.field') || t('search.search') || 'Search'} placeholder={t('search.field')} data-site-suggest="" />
                      {t('search.search') ? <button type="submit" className="uk-button uk-button--primary">{t('search.search')}</button> : null}
                    </form>
                  </Container>
                </div>
              </details>
              {account ? <a className="mh-icon mh-account" href="/account" aria-label={t('account.title') || 'Account'}><Icon name="user" size={20} /></a> : null}
              <CartLink label={t('cart.title')} />
            </div>
          </div>
        </Container>
      </header>
      <span id="main-content" tabIndex={-1} />
      {failed ? (
        <Container>
          <div style={{ paddingTop: 'var(--uk-space-4)' }}>
            <Notice notice={notice} messages={{ invalid: t('errors.try_again'), unavailable: t('errors.try_again') }} />
          </div>
        </Container>
      ) : null}
    </>
  );
}
