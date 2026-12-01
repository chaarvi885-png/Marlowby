# Marlowby — student website

A demonstration BPA 2026–2027 project. No purchases, accounts, personal information collection, or real business partnerships. AI assisted with code, writing, and the paper airplane logo. Your team must document the assistance according to BPA's full policy.

## The files

- `index.html`: words, page sections, form, and map outline.
- `style.css`: colors, fonts, layout, and phone/tablet adjustments.
- `script.js`: city content, map selection, city search, mobile menu, and demo.
- `.nojekyll`: tells GitHub Pages to serve the static files directly.
- `README.md`: these instructions; it is not a completed Works Cited or BPA form.

No React, npm, installation, or build command is needed. Double-click `index.html` to preview locally. Keep the website files and `us-map.svg` together.

## Publish on GitHub Pages

1. Sign in to GitHub and create a new **public** repository named `marlowby`.
2. Choose **Add file → Upload files**. Upload the contents of this folder so `index.html` is at the repository's top level, not inside another folder. Include `.nojekyll` if your file picker shows it. Commit the upload.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose the **main** branch and **/(root)** folder, then save.
6. Wait for GitHub to show the published address. It will normally be `https://YOUR-USERNAME.github.io/marlowby/`.
7. Open that address in a private browser window and on a phone. Visitors should not need an account.
8. To update the site, upload edited files to the same repository and commit. Allow deployment to finish before checking again.

Do not upload a ZIP as the website: upload the extracted files. The public repository exposes your code, so keep credentials and private information out of it. This site is a demonstration educational demo, not a real online store.

## Edit city information

All 12 profiles and 49 business entries are in the `cities` array near the top of `script.js`. Each city includes:

- `description`: its introduction.
- `culture`: cultural highlights.
- `product`: product inspiration.
- `box`: illustrative sample-box ideas, not confirmed contents.
- `businesses`: a list of businesses, each with a `name`, HTTPS `url`, short paraphrased `description`, and optional `note`.
- `sources`: additional city background links.

Change the words inside quotation marks to edit content. Keep commas, brackets, IDs, and `x`/`y` map coordinates intact. Business names and links render automatically; you do not need to write new HTML for each one. The city guide uses `textContent` so research text is displayed as text rather than executed as HTML.

The map's Alaska/Hawaii insets and approximate markers remain. No new photographs, business logos, screenshots, or third-party artwork have been copied. Names link to the businesses' sites, and the existing map credit and AI-assisted airplane attribution remain visible.

## What to customize

- Colors: the variables at the start of `style.css`.
- Homepage and mission wording: `index.html`.
- City research and business URLs: `script.js`.
- Plans and pricing: update both the plan cards/comparison in `index.html` and any corresponding demo text in `script.js`. Team-supplied demonstration plans are Discover ($35/month, 3 products), Explore ($50/month, 5 products), and Experience ($65/month, 8 products). All include city guide information and the tier’s gift.
- Fonts: Georgia for every heading; Arial for all body text, subtitles, and controls. Both are built-in font stacks and require no external connection. No text is italicized.

## Test before submission

- Test at phone, tablet, and desktop widths; check for sideways overflow.
- Check Chrome, Safari, Firefox, and Edge where available. Check on Windows and Mac.
- Use only Tab, Shift+Tab, Enter, Space, and Escape to test navigation, map controls, search, forms, and FAQ.
- Choose each of the 12 cities from both map and list; check matching details and selected states.
- Search by city/state, try no matches, then clear the search.
- Verify every supplied business link opens the correct official website.
- Try every plan, required-field validation, demo review, changes to choices, and reset.
- Refresh the published URL and test without logging in.
- Recheck business information and links, finalize the Works Cited and forms, and proofread before submission.
- Use HTML/CSS validators and review accessibility, contrast, image alternatives, and performance.

## Competition documentation (not completed by this starter)

Prepare the required submission PDF with project URL, Works Cited, BPA Release Forms, and AI Usage and Documentation Form. Read the full referenced AI policy, Style & Reference Manual, and applicable regional/state instructions with your advisor. Keep a record of each teammate's contributions and all research, media licenses, and AI assistance. The event sheet says not to change the project after submission. Prepare a local presentation backup because internet access is not provided at NLC. No score or complete compliance is guaranteed by this starter.

## Map source and logo downloads

- `us-map.svg`: adapted from **Heitordp, Blank US Map (states only)**, Wikimedia Commons, 1 December 2020. Source: https://commons.wikimedia.org/wiki/File:Blank_US_Map_(states_only).svg . Downloaded 16 November 2026. License: CC0 1.0 Universal Public Domain Dedication, https://creativecommons.org/publicdomain/zero/1.0/ . Changes: colors adapted to the website; interactive city markers are a separate overlay. Include this source in your team's BPA Works Cited in the required format. Map is stored locally so it loads without Wikimedia access.
- `airplane-logo.svg`: scalable export of the site's paper airplane logo, created with AI assistance.
- `airplane-logo.png`: transparent 512 × 512 image of that same logo.
- Upload these image files along with the existing website files; keep everything in the same folder.

## FAQ and demonstration contact details

The five FAQ dropdowns are in `index.html`, under `id="faq"`. They explain the community-focused concept, compare plans and recommend Explore, provide demonstration contact details, and describe the proposed shipping and pause/cancellation policies. Contact details are `(202) 555-0147` and `hello@marlowby.example`; these are nonoperational demo details, not a real support channel. The proposed shipping date is the first of each month, with location-dependent delivery time. Proposed recurring billing uses the subscription anniversary day; month-end exceptions are not yet specified. No billing or subscriptions are implemented.

## Graphics-only standards review — 30 November 2026

Reviewed the supplied **2026–2027 Style & Reference Manual**, printed pages 74–79, against the graphics currently shipped with this site. Source: https://www.bpaok.org/_files/ugd/1e4568_66699c1affc342b3b4dee654b42c1038.pdf .

- The airplane is Marlowby's separate brand mark. No official BPA logo, ceremonial shield, or BPA tagline is displayed or altered. Official BPA logo color and lockup restrictions therefore do not require recoloring the Marlowby logo or replacing Marlowby's typefaces.
- The subdued cream, teal, sage, and terracotta design was retained in keeping with the website guidance on a businesslike appearance.
- The first visible organization reference now spells out Business Professionals of America (BPA), following the manual's name-identification guidance.
- A visible graphic-credit block credits the AI-assisted airplane and identifies it as distinct from BPA's marks. The SVG and PNG exports also contain attribution metadata.
- The only third-party image is the U.S. map, whose Commons source identifies a CC0 public-domain dedication. Creator, title, source, date, license, and modifications are recorded beneath the map, in the footer, and in these notes. Public-domain permission, rather than an unsupported fair-use assumption, is the basis for including the complete map.
- No stock photographs, video, music, or third-party business logos are included in this graphics review.

**Submission work still needed:** transfer the graphic sources into the required Works Cited format (the manual's Works Cited section), document AI assistance in the required form, and have your advisor check any release-form requirements for contributors. These notes and the site credits do not replace BPA forms, permissions, or a complete submission review. Recheck sources and permissions before adding new media. This review covers existing graphics only, not the rest of the competition requirements.

## City-content review — 30 November 2026

The team supplied the original city notes and business URLs. Grammar, spelling, punctuation, tone, and paragraph structure were edited with AI assistance. Business descriptions were paraphrased; no marketing paragraph or business image was copied. Ads and tracking query parameters were removed from links, and the malformed Panther Coffee path was corrected to its homepage.

Accuracy edits include five **boroughs** for New York City, Miami Beach as a separate city from Miami, and The Bee Charmer's current website name. Island Soap & Candle Works is described as a regional Hawaiʻi business, not claimed to manufacture in Honolulu. Yoseka is described as a stationery retailer rather than implying all goods are locally sourced. Unverified dietary, material-origin, ownership, and partnership claims were omitted. El West is clearly labeled as a third-party directory listing.

Box ideas remain illustrative. Fresh meals, meats, cheeses, and bread are not promised as ordinary mailed box contents. Expensive clothing and jewelry are not guaranteed supplier products. All three established plan counts, prices, and gift tiers remain unchanged.

The 49 business homepages/directory links were reviewed using the web reader; where that reader could not access Metals and Paint and Taylor Street Art and Books, direct HTTPS requests returned their readable pages. PW Short was also confirmed after an initial reader failure. A reachable page does not prove current stock, ownership, shipping eligibility, or a partnership. Recheck links before submission. The team-supplied Britannica background link was blocked in this environment; it remains labeled regional background, and San Francisco Travel is the primary visitor reference.

### Source ledger (not a completed BPA Works Cited or release form)

Below are the sources linked from each city guide. Access/review date: 30 November 2026, except where a limitation is recorded above. For the final submission, use BPA's Works Cited model and verify page titles, author/publisher, publication dates where available, and required release/AI documentation. Do not invent missing publication dates or claim the sources endorse Marlowby.

#### New York City

- NYC Tourism + Conventions: https://www.nyctourism.com/
- NYC311: the five boroughs and their counties: https://portal.311.nyc.gov/article/?kanumber=KA-02877
- Raaka Chocolate (business information): https://www.raakachocolate.com/
- The WonderMart (business information): https://www.thewondermart.shop/
- Yoseka Stationery (business information): https://yosekastationery.com/
- Lovewild Design (business information): https://lovewilddesign.com/
- Brooklyn Candle Studio (business information): https://brooklyncandlestudio.com/

#### Chicago

- Choose Chicago: https://www.choosechicago.com/
- USC Scalar: The Face of Mexican Chicago: https://scalar.usc.edu/works/latino-metropolis-a-brief-urban-cultural-history-of-us-latinos---1/the-face-of-the-mexican-chicago
- Vicinity Candles (business information): https://vicinitycandles.com/
- Neighborly (business information): https://neighborlyshop.com/
- Transit Tees (business information): https://www.transittees.com/
- Local Style Chips (business information): https://localstylechips.com/

#### San Francisco

- San Francisco Travel: https://www.sftravel.com/
- Britannica: California history (regional background): https://www.britannica.com/place/California-state/History
- Locali Visitor Center (business information): https://www.localfriends.co/
- Golden Gate Fortune Cookie Factory (business information): https://www.goldengatefortunecookies.com/
- The Acme Bread Company (business information): https://www.acmebread.com/
- Thai Spice (business information): https://www.thaispicesanfrancisco.com/

#### Miami

- Greater Miami & Miami Beach visitor guide: https://www.miamiandbeaches.com/
- Panther Coffee (business information): https://panthercoffee.com/
- Buena Vista Candle Company (business information): https://buenavistacandles.com/
- Sweat Records (business information): https://www.sweatrecordsmiami.com/
- Dale Zine Shop (business information): https://dalezineshop.com/

#### Washington, D.C.

- Destination DC: https://washington.org/
- El West (business information): https://www.locally.com/store/257841/el-west
- Smash! Records (business information): https://www.smashrecords.com/
- Stachowski’s Market (business information): https://www.stachowskimarket.com/
- Seylou Bakery & Mill (business information): https://www.seylou.com/

#### Santa Fe

- TOURISM Santa Fe: https://www.santafe.org/
- Kakawa Chocolate House (business information): https://kakawachocolates.com/
- The Ark Bookstore (business information): https://www.arkbooks.com/pages/about-us
- 4KINSHIP (business information): https://www.4kinship.com/
- Remix Audio Bar (business information): https://www.rmxaudiobar.com/

#### Dallas

- Visit Dallas: https://www.visitdallas.com/
- Wild Bill’s Western Store (business information): https://wildbillswestern.com/
- Mozzarella Company (business information): https://www.mozzco.com/
- Beatnik Fine Goods (business information): https://beatnikfinegoods.com/
- 1890 Marketplace (business information): https://eighteenninety.com/marketplace/

#### Savannah

- Visit Savannah: https://visitsavannah.com/
- Savannah Bee Company (business information): https://savannahbee.com/
- Metals and Paint (business information): https://metalsandpaint.com/
- PW Short Mercantile (business information): https://www.pwshort.com/
- Byrd Cookie Company (business information): https://byrdcookiecompany.com/

#### Charleston

- Explore Charleston: https://www.charlestoncvb.com/
- Oliver Pluff & Co. (business information): https://oliverpluff.com/
- Lowcountry Olive Oil (business information): https://lowcountryoliveoil.com/
- Old Whaling Company (business information): https://oldwhalingcompany.com/
- The Tiny Tassel (business information): https://thetinytassel.com/

#### Honolulu

- Go Hawaiʻi: Oʻahu: https://www.gohawaii.com/islands/oahu
- Honolulu Coffee (business information): https://www.honolulucoffee.com/
- Hawaiian Chip Company (business information): https://hawaiianchipcompany.com/
- Island Soap & Candle Works (business information): https://www.islandsoap.com/
- Honolulu Cookie Company (business information): https://www.honolulucookie.com/

#### Nashville

- Nashville Convention & Visitors Corp: https://www.visitmusiccity.com/
- 400 Degrees Hot Chicken (business information): https://www.400degreeshotchicken.com/home
- Poplar Point (business information): https://poplarpointnashville.com/
- Taylor Street Art and Books (business information): https://100tsab.com/about-us
- Icon Popcorn (business information): https://iconpopcorn.com/

#### Asheville

- Explore Asheville: https://www.exploreasheville.com/
- The Bee Charmer (formerly Asheville Bee Charmer) (business information): https://shopbeecharmer.com/
- Moonlight Makers (business information): https://moonlightmakers.com/
- French Broad Chocolate (business information): https://frenchbroadchocolates.com/
- Firewalker Hot Sauce Company (business information): https://firewalkerhotsauce.com/

## Copy cleanup — 30 November 2026

Removed the requested hero/city eyebrow lines, the repeated explanatory note below each city's sources, and the purchase-demo sentence in the plan introduction. Polished grammar and punctuation in the About, plan recommendation, contact, shipping, and billing text. Public website wording and public logo metadata no longer mention AI tools; the factual creation/provenance records remain in these project notes for the required Works Cited and AI Usage and Documentation Form. On-site map attribution and source links remain. The subscription form still clearly identifies the no-payment demo.

## Review copy — 30 November 2026

Removed the requested second mission paragraph. The remaining mission explains the connection between curious visitors, local communities, and small businesses without asserting established partnerships. Rechecked required site sections, internal navigation targets, unique IDs, the five FAQs, the expanded first BPA name reference, retained source links/CC0 map credit, and documented graphics provenance. The previous browser checks covered all 12 city profiles, 49 business links rendered in their guides, and phone/tablet/desktop widths.

This is a website review copy, not a certification of a complete competition submission. Still needed: the published public URL; final Works Cited formatted to the manual; required release forms and AI Usage and Documentation Form; confirmation of the full AI policy and regional/state requirements; and final testing on the team's actual presentation devices and browsers. Public-facing copy omits tool names, but this documentation must accurately disclose assistance. No changes should be made after the competition submission date where prohibited by the event rules.
