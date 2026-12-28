// Writes every page from the texts below: node build.mjs. The privacy pages keep their own <main>; only the shell
// around it is renewed. No dependencies, nothing loaded from other sites.
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

process.chdir(import.meta.dirname);

const URL_ = 'https://treesap-ai.github.io/aifactory/';
const STORE = 'https://chromewebstore.google.com/detail/';

// store: set it when the store page is public; until then the page says it is not out yet and has no button.
const P = [
  {
    id: 'markstay', name: 'MarkStay', what: 'Web highlighter and notes', price: 15, color: '#9a3412', store: 'markstay-web-highlighter/nhhplknkfoifdigockomgicflfjcdllh',
    size: [1160, 538], small: [360, 498], alt: 'A web page with yellow, green and pink highlights next to the MarkStay popup, which lists the three quotes',
    head: 'Highlight any web page. Find it again.',
    lead: 'Mark text in four colors, add notes, and search everything you kept. It all stays on your computer.',
    short: 'Free for 20 pages',
    features: [
      ['Mark it your way', 'Use the color bar that appears when you select text, the right-click menu, or <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>H</kbd>.'],
      ['Write a note on it', 'Click a highlight to add a note, change its color, or remove it.'],
      ['See it when you come back', 'Turn on “Bring highlights back automatically”, or click the icon to show them on one page.'],
      ['Search everything', 'Quotes, notes, titles and addresses are in one library. Copy any page as Markdown.'],
    ],
    free: ['Up to 20 pages, any number of highlights on each', 'All 4 colors, notes and search', 'Copy a page as Markdown', 'Full backup and restore'],
    pro: ['Unlimited pages', 'Export the whole library to Markdown or CSV'],
    limits: ['It does not work in PDFs, Chrome’s own pages, embedded frames, or text inside Shadow DOM.', 'If a page’s text changes, the highlight is no longer drawn there. The quote and note stay in your library.', 'There is no sync. Use the backup file to move to another computer. Removing the extension deletes highlights that are not backed up.'],
  },
  {
    id: 'tabvault', name: 'TabVault', what: 'Tab session manager and backup', price: 9, color: '#1e40af', store: 'tabvault-local-tab-sessio/lkjcldifhkajchbameommkmdcmmhpnmk',
    size: [410, 628], alt: 'The TabVault popup with buttons to save tabs, close duplicates and copy Markdown, above two saved sessions',
    head: 'Save your tabs. Close them. Get them back.',
    lead: 'Keep a whole window as a session and reopen it when you need it, pinned tabs included.',
    short: 'Free for 5 sessions',
    features: [
      ['Save the window in one click', 'Choose “Save &amp; close” to clear the window at the same time.'],
      ['Search saved tabs', 'Find a tab by session name, title or address.'],
      ['Close exact duplicates', 'Active, pinned and different <code>#hash</code> tabs are left alone.'],
      ['Copy as Markdown', 'Turn your open tabs into a list you can paste into notes.'],
    ],
    free: ['Up to 5 saved sessions', 'Search and restore', 'Duplicate cleaner', 'Copy as Markdown'],
    pro: ['Unlimited sessions', 'Automatic snapshots every hour or day, last 20 kept', 'Export and import as JSON, export as HTML'],
    limits: ['It saves <code>http</code> and <code>https</code> pages only. Chrome’s own pages and local files are not saved, and “Save &amp; close” never closes them.', 'Sessions are kept in Chrome’s storage on this computer. There is no sync.'],
  },
  {
    id: 'bindtabs', name: 'BindTabs', what: 'Save tabs and web pages as one PDF', price: 12, color: '#5b3cc4',
    size: [1160, 538], small: [360, 470], alt: 'A web page next to the BindTabs popup with three tabs ticked and a Combine button',
    head: 'Many tabs, one PDF.',
    lead: 'Combine open tabs or a list of links into one PDF with bookmarks and selectable text.',
    short: 'Free for 3 pages at a time',
    features: [
      ['Sharp, selectable text', 'Chrome’s own print engine makes the PDF on your computer. Links keep working.'],
      ['Bookmarks for every page', 'Each page you add becomes an entry in the PDF outline.'],
      ['Tabs or links', 'Save the current page, tick open tabs, or paste a list of addresses.'],
    ],
    free: ['Save the current page, no limit', 'Combine up to 3 tabs or links', 'All paper size, orientation, background and footer options'],
    pro: ['Combine any number of tabs and links'],
    limits: ['Chrome shows a “started debugging this browser” bar while the PDF is made. It goes away when it is done.', 'Chrome’s own pages and the Web Store cannot be printed.'],
  },
  {
    id: 'duskpdf', name: 'DuskPDF', what: 'Dark mode for PDFs', price: 5, color: '#1f2937',
    size: [1160, 538], small: [360, 272], alt: 'A PDF shown in dark colors in Chrome’s viewer, next to the DuskPDF popup',
    head: 'Dark mode for PDFs.',
    lead: 'Read in Dark, Black, Sepia or Gray inside Chrome’s own PDF viewer.',
    short: 'Free for one PDF at a time',
    features: [
      ['Colors stay natural', 'Red stays red. Diagrams and highlights keep their hue.'],
      ['Web and local files', 'Works on PDF tabs, embedded PDFs and files on your computer.'],
      ['Your files are not read', 'It is a visual filter over the viewer. It never opens or uploads the PDF.'],
    ],
    free: ['Any PDF, one at a time', 'All 4 themes', '“Always on” for up to 3 sites (local files count as one)'],
    pro: ['“Always on” for any number of sites', 'Every PDF on the web'],
    limits: ['Photos inside a PDF look inverted in brightness.', 'It does not apply in the viewer’s fullscreen mode, or in other viewers such as Google Drive.', 'While it is on, Chrome’s <code>⋮</code> menu looks dimmed, and text on a page as gray as the viewer itself may be hard to read.', 'For local files, turn on “Allow access to file URLs” in Chrome’s extension settings.'],
  },
  {
    id: 'typestash', name: 'TypeStash', what: 'Text expander and snippets', price: 15, color: '#4338ca',
    size: [1160, 538], small: [360, 459], alt: 'A message written with snippets, next to the TypeStash popup listing the codes /sig, /ship, /thanks and /meet',
    head: 'Type a code. Get the whole text.',
    lead: 'Write <code>/sig</code>, press Space, and your signature is there. Your snippets stay on your computer.',
    short: 'Free for 20 snippets',
    features: [
      ['Works as you type', 'Turn on “Expand codes as I type” to use your codes in text fields on any site.'],
      ['Or pick from a list', 'Press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> and search, without giving access to all sites.'],
      ['Dates and cursor', 'Use <code>{date}</code>, <code>{date+7}</code>, <code>{time}</code> and <code>{cursor}</code> in your text.'],
    ],
    free: ['20 snippets', 'Dates, time and cursor position', 'Search, backup and CSV import'],
    pro: ['Unlimited snippets', 'Blanks to fill in: <code>{ask:Name}</code> asks each time and fills every place'],
    limits: ['It inserts plain text, without bold, links or images.', 'It does not work in Google Docs, password fields, PDFs or Chrome’s own pages.', 'There is no sync. Use the backup file to move to another computer.'],
  },
  {
    id: 'stylepeek', name: 'StylePeek', what: 'CSS, Tailwind and design token inspector', price: 19, color: '#111c33',
    size: [1118, 573], small: [338, 346], alt: 'The StylePeek panel over a web page, showing the CSS of a button',
    head: 'Point at anything. Read its CSS.',
    lead: 'See clean CSS, box model, fonts and colors on hover, without opening DevTools.',
    short: 'Free CSS inspector',
    features: [
      ['Clean CSS on hover', 'Browser defaults are left out. Click or press Space to pin, then copy.'],
      ['Tailwind classes (Pro)', 'Layout, spacing, type and colors become utility classes you can paste.'],
      ['Design tokens (Pro)', 'Export a page’s colors, fonts and radii as CSS variables, JSON or a Tailwind config.'],
      ['Contrast check (Pro)', 'See the WCAG 2.1 ratio with AA and AAA results.'],
    ],
    free: ['CSS inspector with box model', 'Copy clean CSS', 'Keyboard navigation', 'Top 6 page colors and fonts'],
    pro: ['Tailwind converter', 'Full design token export', 'Contrast check', 'Unlimited colors, SVG copy and download'],
    limits: ['Chrome’s own pages, the Web Store and frames from other sites cannot be inspected.', 'It shows computed styles, which can differ from the original source.', 'Width and height are shown but not copied, and the font family is not part of the Tailwind classes.'],
  },
];
const out = P.filter((p) => p.store), next = P.filter((p) => !p.store);
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/"/g, '&quot;');

const shell = ({ path, title, text, main, image = 'img/og-home.png', data, noindex }) => {
  // The 404 page is served at any depth, so only it needs absolute links.
  const r = path === '404.html' ? '/aifactory/' : path.includes('/') ? '../' : '';
  const canonical = URL_ + path.replace(/index\.html$/, '');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <title>${title}</title>
  <meta name="description" content="${plain(text)}">
${noindex ? '  <meta name="robots" content="noindex">' : `  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${plain(text)}">
  <meta property="og:image" content="${URL_}${image}">
  <meta name="twitter:card" content="summary_large_image">`}
  <link rel="icon" href="${r}favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${r}style.css">${data ? `\n  <script type="application/ld+json">${JSON.stringify(data)}</script>` : ''}
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="container">
      <a class="brand" href="${r}index.html"><img src="${r}favicon.svg" alt="" width="28" height="28">Local-First Extensions</a>
      <nav aria-label="Main">
        <a href="${r}index.html#extensions">Extensions</a>
        <a href="${r}index.html#pricing">Pricing</a>
        <a href="${r}index.html#support">Support</a>
      </nav>
    </div>
  </header>
${main}
  <footer class="site-footer">
    <div class="container">
      <p>Local-First Extensions. No accounts, no tracking.</p>
      <nav aria-label="Footer">
        ${P.map((p) => `<a href="${r}${p.id}/index.html">${p.name}</a>`).join('\n        ')}
        <a href="${r}privacy.html">Privacy policies</a>
      </nav>
    </div>
  </footer>
</body>
</html>
`;
};

const install = (p) => `<a class="btn primary" href="${STORE}${p.store}">Add ${p.name} to Chrome</a>`;
const shot = (p, r, eager) => {
  const img = `<img src="${r}img/${p.id}.webp" width="${p.size[0]}" height="${p.size[1]}" alt="${p.alt}"${eager ? '' : ' loading="lazy"'}>`;
  return p.small ? `<picture><source media="(max-width: 640px)" srcset="${r}img/${p.id}-s.webp" width="${p.small[0]}" height="${p.small[1]}">${img}</picture>` : img;
};
const list = (items) => `<ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul>`;

const home = `  <main id="main">
    <section class="hero container">
      <h1>Chrome extensions that keep your data on your computer.</h1>
      <p class="lead">Free to use, no account. If you need more, Pro is one payment, not a subscription.</p>
    </section>

    <section class="container" id="extensions" aria-label="Extensions you can install">
      <div class="panels">
        ${out.map((p) => `<article class="panel ${p.id}" style="--c:${p.color}">
          <div class="panel-text">
            <h2><img src="img/icon-${p.id}.png" alt="" width="40" height="40">${p.name}</h2>
            <p class="big">${p.head}</p>
            <p>${p.lead}</p>
            <div class="actions">${install(p)}<a class="btn ghost" href="${p.id}/index.html">About ${p.name}</a></div>
            <p class="terms">${p.short}. Pro is $${p.price} once.</p>
          </div>
          <div class="panel-shot">${shot(p, '', true)}</div>
        </article>`).join('\n        ')}
      </div>
    </section>

    <section class="container block">
      <h2>Not in the store yet</h2>
      <p class="muted">These are built and waiting to be published. You can read about them now.</p>
      <ul class="next">
        ${next.map((p) => `<li><a href="${p.id}/index.html"><img src="img/icon-${p.id}.png" alt="" width="40" height="40" loading="lazy"><span><strong>${p.name}</strong><span>${p.what}</span></span></a></li>`).join('\n        ')}
      </ul>
    </section>

    <section class="container block split">
      <h2>What “local” means here</h2>
      <dl>
        <div><dt>Your data is not sent to us</dt><dd>Highlights, notes, tabs, snippets and PDFs stay in your browser. We have no server that could receive them.</dd></div>
        <div><dt>Free use makes no network requests</dt><dd>Only a Pro license key is checked, over HTTPS, with our payment provider Polar.</dd></div>
        <div><dt>What Chrome asks you to allow</dt><dd>MarkStay asks for access to all sites only if you turn on “Bring highlights back automatically”. TabVault needs to see the titles and addresses of your tabs to save them. Chrome describes that as reading your browsing history.</dd></div>
      </dl>
    </section>

    <section class="container block" id="pricing">
      <h2>Pricing</h2>
      <p class="muted">Every extension has a free version. Pro is a one-time payment for each extension.</p>
      <table class="prices">
        <thead><tr><th scope="col">Extension</th><th scope="col">Free</th><th scope="col">Pro adds</th><th scope="col">Pro price</th></tr></thead>
        <tbody>
          ${P.map((p) => `<tr><th scope="row"><a href="${p.id}/index.html">${p.name}</a>${p.store ? '' : '<small>Not in the store yet</small>'}</th><td data-label="Free">${p.free.join('. ')}.</td><td data-label="Pro adds">${p.pro.join('. ')}.</td><td class="price" data-label="Pro price">$${p.price} once</td></tr>`).join('\n          ')}
        </tbody>
      </table>
    </section>

    <section class="container block split" id="support">
      <h2>Questions</h2>
      <div class="faq">
        <details><summary>How do I buy Pro?</summary><p>Install the free version first and see if it suits you. The Pro section inside the extension opens the payment page. Polar handles the payment and gives you a license key to enter there.</p></details>
        <details><summary>Can I get a refund?</summary><p>Yes. If Pro does not work as expected in your browser, reply to your Polar receipt within 14 days for help or a refund.</p></details>
        <details><summary>Where do I ask for help?</summary><p>Write to the support address on the extension’s Chrome Web Store page, or reply to your Polar receipt.</p></details>
        <details><summary>Do my highlights or tabs sync to another computer?</summary><p>No. They stay on the computer where you saved them. MarkStay can save a backup file for free, and TabVault can export one with Pro.</p></details>
      </div>
    </section>
  </main>`;

const product = (p) => `  <main id="main">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb"><a href="../index.html">Home</a> / ${p.name}</nav>
      <article class="panel solo ${p.id}" style="--c:${p.color}">
        <div class="panel-text">
          <p class="name"><img src="../img/icon-${p.id}.png" alt="" width="40" height="40">${p.name}</p>
          <h1>${p.head}</h1>
          <p>${p.lead}</p>
          ${p.store ? `<div class="actions">${install(p)}</div>
          <p class="terms">${p.short}. Pro is $${p.price} once. No account.</p>` : `<p class="soon">Not in the Chrome Web Store yet</p>
          <p class="terms">${p.short}. Pro will be $${p.price} once.</p>`}
        </div>
        <div class="panel-shot">${shot(p, '../', true)}</div>
      </article>
    </div>

    <section class="container block split">
      <h2>What it does</h2>
      <dl>
        ${p.features.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('\n        ')}
      </dl>
    </section>

    <section class="container block split">
      <h2>Free and Pro</h2>
      <div class="plans">
        <div><h3>Free</h3>${list(p.free)}</div>
        <div><h3>Pro, $${p.price} once</h3><p class="muted">Everything in Free, plus:</p>${list(p.pro)}</div>
      </div>
    </section>

    <section class="container block split">
      <h2>Good to know</h2>
      <div>${list(p.limits)}
        <p><a href="privacy.html">${p.name} privacy policy</a></p>
        ${p.store ? `<div class="actions">${install(p)}</div>` : `<p>Available now: ${out.map((x) => `<a href="../${x.id}/index.html">${x.name}</a>`).join(' and ')}.</p>`}
      </div>
    </section>
  </main>`;

const offer = (p) => [0, p.price].map((price) => ({ '@type': 'Offer', name: price ? 'Pro' : 'Free', price, priceCurrency: 'USD' }));
const pages = [
  { path: 'index.html', title: 'Local-First Extensions: Chrome tools that keep your data on your computer', text: 'Highlight web pages with MarkStay and save tab sessions with TabVault. Free to use, no account, no tracking. Pro is one payment.', main: home, data: { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Local-First Extensions', url: URL_ } },
  ...P.map((p) => ({
    path: `${p.id}/index.html`, title: `${p.name}: ${p.what} for Chrome`, text: `${p.head} ${p.lead} ${p.short}, Pro is $${p.price} once.`, main: product(p), image: `img/og-${p.id}.png`,
    data: p.store && { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: p.name, description: plain(p.lead), applicationCategory: 'BrowserApplication', operatingSystem: 'Chrome', url: `${URL_}${p.id}/`, image: `${URL_}img/icon-${p.id}.png`, offers: offer(p) },
  })),
  ...['privacy.html', ...P.map((p) => `${p.id}/privacy.html`)].map((path) => {
    const name = P.find((p) => path.startsWith(p.id))?.name;
    const main = readFileSync(path, 'utf8').match(/ *<main[\s\S]*<\/main>/)[0].replace(/<main[^>]*>/, '<main id="main" class="container">');
    return { path, title: name ? `${name} privacy policy` : 'Privacy policies: Local-First Extensions', text: name ? `What ${name} stores on your computer, and what it never sends.` : 'Privacy policies of all Local-First Chrome extensions.', main };
  }),
  { path: '404.html', title: 'Page not found: Local-First Extensions', text: 'This page does not exist.', noindex: true, main: '  <main id="main" class="container hero"><h1>This page does not exist.</h1><p class="lead">The address may have changed.</p><p><a class="btn primary" href="/aifactory/">See the extensions</a></p></main>' },
];
for (const p of pages) writeFileSync(p.path, shell(p));
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${URL_}${p.path.replace(/index\.html$/, '')}</loc></url>`).join('\n')}\n</urlset>\n`);

// Check: every local link and picture exists, and each anchor is on its page.
for (const { path } of pages) {
  const html = readFileSync(path, 'utf8');
  for (const [, link] of html.matchAll(/(?:href|src|srcset)="([^"]+)"/g)) {
    if (/^https?:/.test(link)) continue;
    const [file, hash] = link.replace(/^\/aifactory\//, './').split('#');
    let to = file ? new URL(file, `file:///${process.cwd().replaceAll('\\', '/')}/${path}`) : new URL(`file:///${process.cwd().replaceAll('\\', '/')}/${path}`);
    assert(existsSync(to), `${path}: ${link}`);
    if (statSync(to).isDirectory()) to = new URL('index.html', to);
    if (hash) assert(readFileSync(to, 'utf8').includes(`id="${hash}"`), `${path}: ${link}`);
  }
}
console.log(`${pages.length} pages`);
