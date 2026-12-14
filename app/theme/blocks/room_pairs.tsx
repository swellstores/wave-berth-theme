import type { ProductList, SiteInfo, Translate } from 'ui-kit';
import { pricesHiddenFor, SellList } from 'ui-kit';

// A product section's block: pieces that complete the room (the product's up-sells by default), each with one-click
// add and a reviews app's stars.
export const schema = {
  label: 'Completes the room',
  icon: 'grid',
  fields: [
    { id: 'products', type: 'product_list', label: 'Products', help: 'The product\'s up-sells.', max: 4, default: { from: 'up_sells', limit: 3 } },
  ],
} as const;

type Props = { t: Translate; site?: SiteInfo; products?: ProductList | null };

export default function RoomPairs({ t, site, products }: Props) {
  if (!products?.items?.length) return null;
  const hidden = pricesHiddenFor(site, t('product.sign_in_prices'), { label: t('product.prices_pending'), href: site?.theme_settings?.apply_page });
  return (
    <div>
      {t('product.pairs_with') ? <p className="ps-label" style={{ marginBottom: 'var(--uk-space-3)' }}>{t('product.pairs_with')}</p> : null}
      <SellList list={products} pricesHidden={hidden} labels={{ add: t('product.quick_add'), choose: t('product.choose'), was: t('product.was'), now: t('product.now'), sold_out: t('product.sold_out'), rating: (average, count) => t('product.rated', { average, count }) }} />
    </div>
  );
}
