# A.I. Ivory Hub

A.I. Ivory Hub is a standalone site: free AI resources, guides and packs for creators, plus the HQ management app. It is a separate website from Ivory's portfolio and doesn't link to it.

Live at https://ivorywright-maker.github.io/aiivory-hub/

- `index.html` — free-resources hub / link-in-bio. Edit the `SITE` block at the bottom for the Kit sign-up URL, store URL, and resource links. Empty URLs show "coming soon" / "comment the keyword".
- `shop.html` — product page for paid packs. Paste the Gumroad/Stan link into the `SHOP` block at the bottom to switch the buy button on.
- `assets/brand/` — the A.I. Ivory logo (keys circle + lettering, made for the navy background), favicon, app icon and share image.
- `assets/mascot/` — the A.I. Ivory mascot (matte ivory "Bean" robot): `main.webp` in the hero, plus outfit cutouts placed by section: campus (How it works), cozy (Free resources), grad (Packs & courses), pro (About), sport (sign-up card). Transparent WebP made from the OpenArt originals.
- `veterans.html` (VETS) — veterans landing page and the target of the veterans QR code (`assets/qr-veterans.*`): field card first, then templates, with direct links to each template.
- `free/va-field-card.html` — VA Field Card: who to call, Intent to File, claim steps, appeal lanes. Tap-to-call on phones, prints as 2 pages. Links into `va-letters.html#t1`–`#t5`, the Scam Shield card and the seniors course.
- `free/` — free guides (lead magnets): `claude-starter-kit.html` (CLAUDE), `ai-short-film-workflow.html` (FILM).
- `hq/` — A.I. Ivory HQ (noindex): content pipeline, DM-keyword funnel, offer ladder, course builder, money calculator + ledger, playbook. Data lives in your own browser (localStorage); export backups from Settings.

Checkout and email capture happen on Gumroad/Stan and Kit, not on GitHub Pages (Pages isn't allowed to run an online store).

Hosted free on GitHub Pages from `main`. Built and maintained with Claude.
