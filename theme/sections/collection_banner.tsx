import type { CollectionData, Translate } from 'ui-kit';
import { Breadcrumbs, Container, Image, RichText, sectionColours } from 'ui-kit';

// A category's opening, all from the store: the trail (Home, its parent), its name, its description and product count,
// its photo beside them, and its subcategories as a row of links (with their photos when they have them), so a shopper
// in Living room can go straight to Sofas or Lighting. Without a photo the words stand alone on a quiet band. On a
// phone the photo comes first and the subcategories swipe.
export const schema = {
  label: 'Category banner',
  icon: 'image',
  fields: [
    { id: 'collection', type: 'collection', label: 'Category', default: 'current' },
    { id: 'layout', type: 'select', label: 'Layout', options: ['photo', 'plain'], default: 'photo' },
    { id: 'show_description', type: 'select', label: 'Description', options: ['show', 'hide'], default: 'show' },
    { id: 'show_count', type: 'select', label: 'Product count', help: 'The product grid shows one too.', options: ['hide', 'show'], default: 'hide' },
    { id: 'show_children', type: 'select', label: 'Subcategory links', options: ['show', 'hide'], default: 'show' },
    { id: 'tone', type: 'select', label: 'Background', options: ['muted', 'page'], default: 'muted' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
    { id: 'accent_colour', type: 'color', label: 'Accent color' },
  ],
} as const;

type Props = {
  t: Translate; collection?: CollectionData | null; layout?: string; show_description?: string; show_count?: string; show_children?: string; tone?: string;
  background_colour?: string; text_colour?: string; accent_colour?: string;
};

export const styles = `
& .cb{padding:0;overflow:hidden}
& .cb--muted{background:var(--uk-color-muted-bg)}
& .cb-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);align-items:stretch;min-height:clamp(300px,32vw,460px)}
& .cb-grid--plain{grid-template-columns:minmax(0,1fr);min-height:0}
& .cb-words{display:flex;flex-direction:column;justify-content:center;gap:var(--uk-space-4);padding:var(--uk-space-8) 0;padding-inline-end:clamp(24px,5vw,80px)}
& .cb-grid--plain .cb-words{padding:var(--uk-space-7) 0 var(--uk-space-6)}
& .cb-words h1{margin:0}
& .cb-desc{max-width:38em;color:var(--uk-color-text-muted)}
& .cb-desc>:last-child{margin-bottom:0}
& .cb-count{margin:0;font-size:var(--uk-text-sm);color:var(--uk-color-text-muted)}
& .cb-photo{position:relative;margin-inline-end:calc(-1 * max(var(--uk-gutter),(100vw - var(--uk-container-wide)) / 2 + var(--uk-gutter)))}
& .cb-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
& .cb-kids{position:relative;display:flex;gap:var(--uk-space-3);margin:0;padding:var(--uk-space-5) 0;list-style:none;overflow-x:auto;scrollbar-width:thin;border-top:1px solid var(--uk-color-line)}
& .cb-kid{display:flex;align-items:center;gap:12px;flex:none;min-height:44px;padding:6px;padding-inline-end:18px;border:1px solid var(--uk-color-line-strong);border-radius:var(--uk-radius-pill);background:var(--uk-color-bg);font-size:var(--uk-text-sm);font-weight:500;color:var(--uk-color-ink);text-decoration:none;white-space:nowrap}
& .cb-kid--text{padding:0 18px}
& .cb-kid .uk-media{width:40px;height:40px;border-radius:var(--uk-radius-sm)}
& .cb-kid:hover{border-color:var(--uk-color-ink)}
@media (max-width:900px){
& .cb-grid{grid-template-columns:minmax(0,1fr);min-height:0}
& .cb-photo{order:-1;margin:0 calc(-1 * var(--uk-gutter));aspect-ratio:4/3}
& .cb-words{padding:var(--uk-space-6) 0}
& .cb-kids{margin-inline-end:calc(-1 * var(--uk-gutter));padding-inline-end:var(--uk-gutter)}
}
`;

export default function CollectionBanner(p: Props) {
  const { t } = p;
  const c = p.collection && typeof p.collection === 'object' ? p.collection : null;
  if (!c) return null;
  const photo = p.layout !== 'plain' && c.image?.url ? c.image : null;
  const kids = p.show_children === 'hide' ? [] : (c.children ?? []).filter((k) => k && typeof k.url === 'string' && k.name);
  const pictured = kids.some((k) => k.image?.url);
  const desc = p.show_description === 'hide' ? [] : Array.isArray(c.description) ? c.description : [];
  const count = p.show_count === 'show' && typeof c.count === 'number' ? t('collection.count', { count: c.count }) : '';
  return (
    <section className={`cb${p.tone === 'page' ? '' : ' cb--muted'}`} style={{ ...sectionColours(p) }}>
      <Container>
        <div className={photo ? 'cb-grid' : 'cb-grid cb-grid--plain'}>
          <div className="cb-words">
            <Breadcrumbs items={[t('navigation.home') ? { name: t('navigation.home'), url: '/' } : null, c.parent, { name: c.name, url: c.url }]} label={t('navigation.breadcrumb')} />
            <h1 className="uk-heading uk-heading--xl">{c.name}</h1>
            {desc.length ? <div className="cb-desc"><RichText value={desc} /></div> : null}
            {count ? <p className="cb-count">{count}</p> : null}
          </div>
          {photo ? <div className="cb-photo"><Image image={photo} sizes="(max-width: 900px) 100vw, 55vw" priority /></div> : null}
        </div>
        {kids.length ? (
          <nav aria-label={t('collection.subcategories') || undefined}>
            <ul className="cb-kids">
              {kids.map((k, i) => (
                <li key={k.slug || i}>
                  <a className={pictured ? 'cb-kid' : 'cb-kid cb-kid--text'} href={k.url}>
                    {pictured ? <span className="uk-media">{k.image?.url ? <Image image={k.image} alt="" width={80} height={80} sizes="40px" /> : null}</span> : null}
                    {k.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </Container>
    </section>
  );
}
