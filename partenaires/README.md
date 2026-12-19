# Ruspina Privilege — partner presentation website

A static website (plain HTML, CSS and JavaScript). No build step, no framework, no server needed.
The website content is in French. Brand: Interact Club Ruspina.

## Structure

```
ruspina-privilege/
├── index.html                 Page structure and all French text
├── css/style.css              All styles (colour tokens at the top, per section)
├── js/script.js               Menu, card flip/tilt, tabs, package selector, WhatsApp links
├── assets/
│   ├── logos/interact-club-ruspina-white.png   Official logo (white, transparent)
│   └── images/                club-group.jpg, club-action-1.jpg, club-action-2.jpg
└── README.md
```

## Open it locally

Double-click `index.html`. On Android, open the folder in a file manager and open `index.html` with Chrome.
(The page works from `file://`; no local server is required.)

## External dependency

Fonts (Bricolage Grotesque and IBM Plex Mono) load from Google Fonts through the `<link>` in `index.html`.
Without internet the site falls back to system fonts and stays readable, but looks different.
To self-host: download both families (for example from fontsource.org), place the files in `assets/fonts/`,
add `@font-face` rules at the top of `css/style.css`, and remove the two Google Fonts `<link>` tags.

## Edit content

- **Text**: edit `index.html` (search for the sentence you want to change).
- **Partner formulas (10% / 20% / 25%)**: edit the `PK` array in `js/script.js` (name, headline, what the business offers, what the club provides, WhatsApp message). The comparison list below the selector is in `index.html` (`class="cmp"`).
- **Images**: replace the files in `assets/images/` keeping the same file names (group photo about 3:2; action photos are shown 16:9).
- **Logo**: replace `assets/logos/interact-club-ruspina-white.png`. It is white, so it only works on dark backgrounds (cards and footer). Do not recolour or redraw the official logo.
- **Card mockups**: the front/back cards are CSS mockups labelled "illustrative" in the page. When final card designs exist, they can replace the faces generated in `js/script.js` (`F` and `B`).
- **Colours**: the palette is in `css/style.css` (ink #13171A, paper #F5F3EC, citrus #CCEB4F, coral #FF6B4A). Every section sets its own text/background pair; keep text contrast at 4.5:1 or more.

## Change the WhatsApp number

1. `js/script.js`, first lines: `const CONFIG={whatsapp:"21654518495"}`. Format: country code, no `+`, no spaces, no leading zero (Tunisia: `216` + 8 digits). This number drives all WhatsApp buttons (package selector and closing section).
2. `index.html`: the three closing-section buttons (`class="wa"`) contain `https://wa.me/21654518495` as a fallback link when JavaScript is off. Replace the number there too (search for `21654518495`).
3. `index.html`: the visible line `WhatsApp · +216 54518495`.

Each button opens WhatsApp with a prepared French message; nothing is sent automatically. Messages are in `script.js` (`WA_MSG` for the closing-section buttons, the `m:` field of each `PK` formula for the selector).

## Deploy

Any static host works; upload the whole `ruspina-privilege` folder.
- **Netlify**: drag and drop the folder on app.netlify.com/drop.
- **GitHub Pages**: push the folder to a repository, then Settings → Pages → deploy from the main branch.
- **Vercel**: import the repository (framework preset "Other", no build command).

Test on a phone after deploying: menu, card flip, package selector, WhatsApp buttons.

## Notes

- There is no partnership form and no backend, by design: contact happens through WhatsApp.
- Card images and partner visuals in the page are illustrative concepts, not approved production designs.
- No member counts, partner names or results are shown; add them only once verified.
- Before sending the link, confirm consent for people shown in the photos, especially minors.
