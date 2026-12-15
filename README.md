# Berth

Berth is a free storefront theme for **Wave**, the Swell storefront app with a visual editor and an AI agent. It is quiet and image-led: large photographs, a soft warm palette and a calm serif, with a product page that answers what shoppers ask before a big purchase. It suits furniture, decor and lighting stores.

![Berth on a desktop screen](assets/preview.png)

- Listing copy (the Swell Theme Store page): [`DESCRIPTION.md`](DESCRIPTION.md)
- The installable theme app: [`app/`](app)

## Using it

1. Install Berth from the Swell Theme Store. It is free.
2. Customize it in the Wave editor: click any section or line of text to change it, set fonts, colors, spacing and Berth's own settings in the Theme tab, or ask the AI agent for a change in plain words.
3. Publish when it's ready. Until then every change stays a draft.

Berth reads the store's own Swell data (products and their attributes, such as Width, Lead time and Delivery, categories, menus, contacts, policies and payment methods), so set those up in the Swell dashboard first. Shoppers check out on Swell's hosted checkout.

## What's inside

Berth changes the store's look and gives the product page the facts furniture shoppers ask for. Its own sections:

- `mega_header`: the header: logo, menu, search with suggestions as you type, account and cart; a menu item with children opens a full-width panel of columns with an optional photo tile, and on phones the menu opens as a drawer; it can lie over a full-width photo at the top of the home page
- `image_hero`: the home page opening: a full-width photo with a heading, text and up to two buttons over it, or beside it on a plain band; a line-drawn room stands in until a photo is added
- `room_tiles`: shopping by room or style: categories (the top ones, ones you pick, or a category's subcategories) as large photo tiles in a row, grid or mosaic; also the categories page
- `collection_banner`: a category's opening: the trail, its name, description and photo, and its subcategories as links
- `collection_grid`: products as large cards (second photo on hover, sale and sold-out badges, swatch dots, an optional quick add) in a grid or one swipeable row; on category and search pages, the count, sort, filters in a sidebar or a drawer, and pages; an optional promo tile among the cards; a samples option where every card has a quick add
- `product_showcase`: the product page: large photos (a grid, a stack or thumbnails, each opening full size) beside a column of blocks for the details, and a buy bar that follows on phones
- `dimensions_specs`: under the product: its dimension attributes as one table, its other attributes as specifications, a bundle's items and its dimension drawing (the photo whose description names it)
- `shop_the_room`: a room photo with a pin on each piece; a pin opens a card with the piece's photo, name, price and quick add
- `lookbook_grid`: room photos as a mosaic or a row, each with a caption and an optional link
- `story_split`: a photo beside the merchant's words, with up to four points with icons and a link
- `showroom_cta`: a showroom band: a photo, the address and opening hours, a map link, the store's phone and email, and a booking button or a bookings app's widget
- `service_points`: a row above the footer: where the store ships, its refund policy, its phone and email and its payment logos, each only when Swell holds it, then the merchant's own points
- `delivery_note`: a short delivery note with an optional link, on the cart page

Its own blocks go in the product page's details column, where the merchant can reorder, hide and add them: `designer_line` ("By …" from an attribute), `size_line` (the size on one line), `purchase_choice` (one-time or subscription), `add_ons` (tick boxes for the product's cross-sells), `pay_over_time` (the merchant's words or a payment app's widget), `shipping_facts` (lead time and stock, white-glove delivery and assembly, from attributes), `material_samples` (free or paid samples: the product's sample variants or sample products), `room_pairs` (the product's up-sells, each with one-click add), `help_line` (the store's phone and email) and `product_notes` (folded description, delivery and returns, and the merchant's own notes).

Its own templates are home, product, collection, categories, search, cart and password, plus About, Contact, Inspiration and Samples page layouts; its own Header group holds the announcement bar and the header with menu panels, and its own Footer group puts the service points above the footer. Its theme settings (`theme/config/settings_content.json`) cover: the product cards' second photo on hover, material and color dots, sale and sold-out badges and quick add; a sticky header; what happens after adding to the cart; Powered by Swell. Its colors, fonts and style choices are in `theme/config/settings.json`.

## How it's built

Berth is built on Swell's shared theme core, like every Wave theme. The core provides the sections every theme has (header, footer, cart, account, search, blog, policies and the rest) and Store text, and every theme must show a Header and a Footer group on every page; Berth adds its own sections, templates, settings and design over it. `app/` is the assembled theme, built from the core and the files here; change Berth's own files and rebuild it, never edit `app/` by hand.

How a section is written, the repository layout and how a theme is assembled are the same for every theme on the core: see the README of [Tide](https://github.com/swellstores/wave-tide-theme), Swell's first free theme.

## License

Berth is open source under the MIT license (`LICENSE`).
