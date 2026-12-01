# The Curated Edit
Run: `npm install`, `npm run dev`. Build: `npm run build` (output `dist`). Needs Node 18+.

- Name: `src/config/site.ts` (also `index.html`). Colors: `tailwind.config.js`.
- Categories / collections: add entries in `src/data/`.
- Articles: fill `body` and `summary` in `articles.ts`, add dates, review, set `published: true`.
- Products: in `products.ts`, add verified title, text, authorized image (file in `public/images/`, plus source and rights), then `published: true`.
- Amazon links: paste your real https link into `affiliateUrl`. Never invent ASINs.
- Affiliate mode: `affiliateEnabled: true`. Until then, do not use tagged links.
- GitHub: create an empty repo, then `git init && git add . && git commit -m init`, `git branch -M main`, `git remote add origin URL`, `git push -u origin main`.
- Cloudflare Pages: connect the repo; build command `npm run build`, output `dist`. With no 404.html, Pages serves the app for direct URLs.
- Update: commit and push. Custom domain: Pages project > Custom domains.
- Public URL setting: not used yet (no canonical or sitemap in this version).

## Not yet included
Article text, photography, prerendering, SEO/Open Graph/structured data, sitemap, robots.txt, ESLint, full product detail and collection advice sections, breadcrumbs.

## Adding an article from the terminal
Create `src/content/articles/my-slug.md` (the file name becomes the URL, `/journal/my-slug`):

    ---
    title: Your title
    category: Design Philosophy
    summary: One-line summary
    date: 2026-12-01
    published: true
    ---
    Intro paragraph.

    ## A heading

    Paragraph text.

Then `git add . && git commit -m "Add article" && git push`. Use `published: false` to keep a draft hidden.

## SEO and Pinterest
`npm run build` also writes a separate HTML file per page with its own title, description, canonical URL, Open Graph tags and JSON-LD, plus `sitemap.xml` and `robots.txt`. Set the public address in `siteUrl` in `src/config/site.ts`. For a preview image, put a file in `public/images/`, set `ogImage` (site default) or add `image: /images/name.jpg` to an article's header. Only use images you have the rights to. Products are not in the sitemap yet.

## Pinterest pins for products
Set each pin's destination link to `<siteUrl>/product/<slug>`. That page opens with the product, a short description and a buy button (fixed to the bottom of the screen on phones). Add a product by appending to `src/data/products.ts` with `published: true`, a real `affiliateUrl`, and an image you have rights to (`image`, `imageRights`).

## Product images and rights
Never use Amazon screenshots, scraped images or Amazon image URLs (the build rejects them). To add an image, put a file in `public/images/products/` and set on the product: `image`, `imageSource` (for example `manufacturer`, `own photo`, or the licensed library), `imageRights` (what permits your use), and optionally `imageCredit`. Set `imageKind: 'inspiration'` for a lifestyle photo that is not the actual product. It then shows with a caption saying so. Without an image, the product shows a text tile.
A possible future Amazon Creators API link-up is stubbed in `src/integrations/providers.ts` (disabled).
