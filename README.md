# Lyric Gifts — Website

Complete multi-page static website for Lyric Gifts (Bengaluru custom photo gifts).
Vanilla HTML/CSS/JS, **no build step**. Works by opening `index.html` directly and on GitHub Pages.
**No prices anywhere on the site** — price is confirmed on WhatsApp.

- WhatsApp orders: `918310231562`
- Email: `lyricgifts@gmail.com`
- Instagram: `@_lyric_gifts_`

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home — hero, top products, how ordering works |
| `products.html` | All 6 products, add to cart / preview |
| `templates.html` | Design template gallery (photo + wish designs) |
| `preview.html` | Design Preview — upload photo, pick design, flat mockup preview |
| `cart.html` | Cart (localStorage), quantities |
| `checkout.html` | Place order → confirmation + WhatsApp send (order auto-typed) |
| `about.html` / `contact.html` / `faq.html` | Info pages |

Shared: `styles.css` (dark plum/amber theme), `app.js` (cart, preview, checkout logic),
`templates.js` (design template data).

## How ordering works

1. Customer adds products/designs to cart (saved in browser `localStorage`).
2. Checkout form → order ID `LG-YYYYMMDD-XXXX` generated, confirmation shown.
3. "Send order on WhatsApp" opens `wa.me/918310231562` with the full order
   pre-typed — customer just hits **Send**, then attaches their photo(s) in the chat.
   (Browsers cannot attach the photo automatically; the site wording makes this one step clear.)
4. Email fallback: `mailto:lyricgifts@gmail.com` with the same order details.

## Adding templates (Canva works, keychain shapes, …)

Edit `templates.js` — copy one object in `LG_TEMPLATES` and change the fields:

```js
{ id:"my-design", name:"My Design", category:"Wishes", type:"wish",
  layout:"wish", accent:"#ffb703", bg:"#2a1a2e",
  headline:"Happy Birthday!", sub:"Balloons & cake", products:["all"] }
```

- `type`: `"photo"` (customer photo placed in design) or `"wish"` (photo-less)
- `layout`: `classic | collage | polaroid | heart | film | minimal | wish`
- `category`: filter chip on the templates page (new categories appear automatically)
- `products`: `["all"]` or e.g. `["mug","keychain"]`

New keychain shapes: add the shape name to the keychain product description in
`app.js` (`LG_PRODUCTS`) and, if needed, a template per shape design.

## Deploy on GitHub Pages

Repo: **kpm1598/LYRIC-GIFTS** (public, `main` branch).

1. Push this folder's contents to the repo root.
2. GitHub repo → **Settings → Pages** → Source: *Deploy from a branch* →
   Branch: `main`, folder `/ (root)` → Save.
3. Site goes live at `https://kpm1598.github.io/LYRIC-GIFTS/` in a minute or two.
4. `.nojekyll` is included so GitHub serves files as-is.

All paths are relative, so the site also works from any subfolder or local file open.

## Rules baked in

- No prices on the site — "Price confirmed on WhatsApp".
- 50% advance, design proof before printing, college pickup Bengaluru.
- Orders open, delivery from 24 Dec 2026, then ready next day.

## Logo, icons, photos (11 Dec 2026 upgrade)
- LG monogram recreated as inline SVG (app.js `logoSVG`) + `favicon.svg`, cream/amber on dark.
- Inline SVG stroke icons (app.js `ICON_PATHS`/`icon()` + `data-icon` placeholders), no emoji icons, no icon font.
- Real product photos are Pexels CDN URLs (no binary files, text-only push safe); sources/licence in `CREDITS.md`.
- The "Orders are open! Delivery from 24 Dec 2026…" banner was removed from home/products/about (11 Dec 2026).


## Fix pass (11 Dec 2026, Kasim live-test feedback)
- `designs.js`: one rich SVG scene engine (1200x600 wrap) for template cards,
  keychain/mousepad mockups and the flat design preview, so the
  design seen on the card is what the customer previews. Canva previous-work themes
  (sunflower polaroid, floral wreath, confetti, brown collage, botanical,
  vintage family, cute cats, balloon script, sweetest, initial wreath) and
  illustrated photoless wish designs (cake, rings, trophy, apple/book, anime
  star, paw/cat, confetti, flowers).
- `logo.js`: exact LG logo from Kasim's Canva design, cropped, white bg made
  transparent, base64 data URI (54 KB) for header/footer/favicon.
- Keychain shapes heart/rectangle/square/oval (white printed front, black
  back): shape selector on product cards + Design Preview, printed mockups
  on products page, shape carried into cart/WhatsApp order.
- Stock photos: Pexels focal-point crops (mug fp 0.14/0.80, gift 0.45/0.62,
  white mugs 0.48/0.68) + object-position; prominent 240px card photos and
  a home gallery.
- Canva copy of photoless designs: design "photoless template"
  (see CREDITS.md for links).

## 3D preview parked (11 Dec 2026)
Kasim said skip the 3D mug preview for now, revisit later. Three.js and
`preview3d.js` are no longer loaded; `preview.html` is a flat design preview
(SVG design scenes on mug/keychain/mousepad mockups, photo upload, template
select, name/wish, add to cart; magic mug keeps a flat pour-hot-drink reveal).
`preview3d.js` stays in the folder, unloaded, for the later revisit.
