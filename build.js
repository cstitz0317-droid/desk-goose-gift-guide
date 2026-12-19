// Builds the gift-guide page (docs/index.html) and the Pinterest pin images (docs/pins/*.png).
// Usage: node build.js        (needs Playwright + Chromium for the pin images)
// Edit config.json (your Amazon tag, site URL) and products.json (the picks), then rebuild.
const fs = require('fs'), path = require('path');
const dir = __dirname;
const cfg = JSON.parse(fs.readFileSync(path.join(dir, 'config.json'), 'utf8'));
const products = JSON.parse(fs.readFileSync(path.join(dir, 'products.json'), 'utf8'));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const link = asin => `https://www.amazon.com/dp/${asin}?tag=${encodeURIComponent(cfg.associateTag)}`;

// ---------- Original goose illustration (used on the page and the pins) ----------
function goose({ x = 0, y = 0, s = 1, accessory = '' } = {}) {
  const acc = {
    heart: `<path d="M150 210 c-10-18-38-14-38 8 0 18 26 32 38 44 12-12 38-26 38-44 0-22-28-26-38-8z" fill="#e0245e"/>`,
    bow: `<path d="M118 60 l-26 -16 v32z M118 60 l26 -16 v32z" fill="#e0245e"/><circle cx="118" cy="60" r="7" fill="#b01848"/>`,
    scarf: `<path d="M92 150 q30 16 62 0 l4 16 q-34 16 -70 0z" fill="#2e7d32"/><path d="M140 160 l10 44 l-16 -2 l-4 -40z" fill="#2e7d32"/>`,
    hat: `<rect x="96" y="18" width="44" height="40" rx="4" fill="#222"/><rect x="84" y="54" width="68" height="9" rx="4" fill="#222"/><rect x="96" y="44" width="44" height="7" fill="#e0245e"/>`,
    party: `<path d="M100 56 l22 -54 l22 54z" fill="#f5b400"/><circle cx="122" cy="2" r="7" fill="#e0245e"/>`,
  }[accessory] || '';
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="150" cy="300" rx="120" ry="16" fill="#000" opacity="0.08"/>
  <path d="M60 230 C40 300 250 320 262 238 C270 190 225 176 190 196 L160 205 C150 175 150 120 140 90 C128 60 96 64 98 98 C100 140 120 170 120 205 C90 200 70 210 60 230Z" fill="#fff" stroke="#d9d4cc" stroke-width="3"/>
  <path d="M262 238 l26 -22 l-8 30z" fill="#fff" stroke="#d9d4cc" stroke-width="3"/>
  <path d="M98 92 L62 100 L98 112Z" fill="#f59e0b"/>
  <circle cx="114" cy="86" r="6" fill="#222"/>
  ${acc}
</g>`;
}

// ---------- Gift guide page ----------
const sections = [
  { id: 'valentine', title: "Valentine's Day goose outfits", sub: 'Dress the office goose for February 14.', label: "Valentine's", acc: 'heart', tint: '#ffe1ea', ink: '#9d1748' },
  { id: 'goose', title: 'Start with the goose', sub: 'The 7-inch desk goose. Most outfits are made for this size.', label: 'The goose', acc: 'bow', tint: '#e7f0fb', ink: '#1d4f86' },
  { id: 'sets', title: 'Outfit sets for every season', sub: 'One box, a whole year of costume changes.', label: 'Outfit sets', acc: 'party', tint: '#fff2cc', ink: '#8a5a00' },
  { id: 'office', title: 'More funny office gifts', sub: 'For coworkers who already have a goose (or deserve a scream).', label: 'Office gifts', acc: 'hat', tint: '#e6f4ea', ink: '#1f6b3a' },
];
const mini = acc => `<svg viewBox="40 0 260 320" aria-hidden="true">${goose({ accessory: acc })}</svg>`;
const variety = { valentine: ['heart', 'bow'], goose: ['bow', '', 'scarf'], sets: ['party', 'scarf', 'hat', 'bow'], office: ['hat', '', 'party', 'scarf', 'bow'] };
const cards = s => products.filter(p => p.section === s.id).map((p, i) => `
        <article class="card">
          <div class="art" style="background:${s.tint}">${p.chip ? `<span class="chip" style="color:${s.ink}">${esc(p.chip)}</span>` : ''}${mini(variety[s.id][i % variety[s.id].length])}</div>
          <div class="body">
            <h3>${esc(p.name)}</h3>
            <p>${esc(p.blurb)}</p>
            <a class="btn" href="${link(p.asin)}" target="_blank" rel="sponsored noopener">See it on Amazon <span aria-hidden="true">&rarr;</span></a>
          </div>
        </article>`).join('');
const faq = [
  ['Does the goose come with outfits?', 'Usually not. The goose and the outfits are normally sold separately, so check each listing before you buy.'],
  ['What size outfits do I need?', 'Most outfits here are made for the popular 7-inch desk goose. Check the size on the listing, because some are made for bigger porch geese.'],
  ['Will it arrive in time for Valentine\u2019s Day?', 'Delivery dates depend on the seller and your location. Amazon shows the expected date before you check out. Order by early February to be safe.'],
  ['How do you choose the picks?', 'We look for products with lots of positive reviews and steady recent sales, and recheck the list every month. We don\u2019t receive free products.'],
];
const ogImage = cfg.siteUrl.replace(/\/?$/, '/') + 'pins/valentine-outfits.png';
const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(cfg.siteTitle)}: Desk Goose Outfits &amp; Funny Office Gifts</title>
<meta name="description" content="Valentine's desk goose outfits, the 7-inch desk goose, seasonal outfit sets and funny office gifts for coworkers.">
<meta property="og:title" content="${esc(cfg.siteTitle)}">
<meta property="og:description" content="Valentine's desk goose outfits, seasonal sets and funny office gifts.">
<meta property="og:image" content="${esc(ogImage)}">
<meta property="og:type" content="website">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='40 0 260 320'>${goose({ accessory: 'heart' })}</svg>`)}">
<style>
  :root { --ink:#2b0d18; --muted:#6b4a55; --accent:#c2185b; --accent-dk:#9d1748; --bg:#fffaf7; --line:#f1dfe4; }
  * { box-sizing:border-box }
  html { scroll-behavior:smooth }
  body { margin:0; font-family: ui-sans-serif, -apple-system, "Segoe UI", Inter, Arial, sans-serif; color:var(--ink); background:var(--bg); line-height:1.55; -webkit-font-smoothing:antialiased }
  a { color:inherit }
  .serif { font-family: "Iowan Old Style", "Palatino Linotype", Georgia, serif }
  .topbar { background:var(--ink); color:#fff; font-size:13px; text-align:center; padding:8px 16px }
  .topbar a { color:#ffc7d7 }
  .hero { background: radial-gradient(1200px 500px at 80% 0%, #ffd6e2 0%, transparent 60%), radial-gradient(900px 500px at 0% 100%, #fff0c7 0%, transparent 55%), var(--bg); }
  .hero-in { max-width:1080px; margin:0 auto; padding:56px 20px 40px; display:grid; grid-template-columns: 1.15fr .85fr; gap:32px; align-items:center }
  .eyebrow { display:inline-block; font-size:13px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; color:var(--accent); background:#fff; border:1px solid var(--line); border-radius:999px; padding:6px 12px }
  h1 { font-size:clamp(38px, 6.2vw, 64px); line-height:1.04; margin:16px 0 14px; letter-spacing:-.01em }
  h1 em { font-style:normal; color:var(--accent) }
  .lede { font-size:19px; color:var(--muted); margin:0 0 24px; max-width:34em }
  .ctas { display:flex; flex-wrap:wrap; gap:12px }
  .cta { text-decoration:none; font-weight:700; border-radius:999px; padding:14px 22px; transition: transform .15s ease, box-shadow .15s ease }
  .cta.primary { background:var(--accent); color:#fff; box-shadow:0 6px 18px rgba(194,24,91,.28) }
  .cta.ghost { background:#fff; color:var(--ink); border:1px solid var(--line) }
  .cta:hover { transform: translateY(-2px) }
  .hero-art { position:relative; aspect-ratio:1; border-radius:36px; background:linear-gradient(160deg,#ffffff 0%, #ffe8ef 100%); border:1px solid var(--line); box-shadow: 0 30px 60px -30px rgba(157,23,72,.35); display:grid; place-items:center; overflow:hidden }
  .hero-art svg { width:78%; height:auto; animation: bob 4s ease-in-out infinite }
  .sticker { position:absolute; font-weight:800; font-size:14px; background:#fff; border:1px solid var(--line); border-radius:999px; padding:8px 14px; box-shadow:0 6px 16px rgba(0,0,0,.06) }
  .s1 { top:18px; left:18px; transform:rotate(-6deg) } .s2 { bottom:22px; right:18px; transform:rotate(5deg); color:var(--accent) }
  @keyframes bob { 0%,100% { transform: translateY(0) rotate(-1deg) } 50% { transform: translateY(-8px) rotate(1deg) } }
  @media (prefers-reduced-motion: reduce) { .hero-art svg { animation:none } .cta:hover, .card:hover { transform:none } }
  nav { position:sticky; top:0; z-index:5; background:rgba(255,250,247,.9); backdrop-filter:blur(8px); border-bottom:1px solid var(--line) }
  nav .in { max-width:1080px; margin:0 auto; padding:10px 20px; display:flex; gap:8px; overflow-x:auto }
  nav a { flex:none; text-decoration:none; font-weight:600; font-size:15px; border-radius:999px; padding:8px 16px; background:#fff; border:1px solid var(--line) }
  nav a:hover { border-color:var(--accent); color:var(--accent) }
  .steps { max-width:1080px; margin:0 auto; padding:36px 20px 8px; display:grid; grid-template-columns:repeat(3,1fr); gap:16px }
  .step { background:#fff; border:1px solid var(--line); border-radius:20px; padding:20px }
  .step b { display:inline-grid; place-items:center; width:32px; height:32px; border-radius:50%; background:var(--accent); color:#fff; margin-bottom:8px }
  .step h3 { margin:0 0 4px; font-size:18px } .step p { margin:0; color:var(--muted) }
  main { max-width:1080px; margin:0 auto; padding:8px 20px 40px }
  section.shelf { padding-top:44px; scroll-margin-top:64px }
  .shelf-head { display:flex; align-items:end; justify-content:space-between; gap:16px; margin-bottom:16px }
  h2 { font-size:clamp(28px,4vw,38px); margin:0; line-height:1.1 }
  .sub { margin:6px 0 0; color:var(--muted) }
  .grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(230px,1fr)); gap:18px }
  .card { background:#fff; border:1px solid var(--line); border-radius:22px; overflow:hidden; display:flex; flex-direction:column; transition: transform .15s ease, box-shadow .15s ease }
  .card:hover { transform:translateY(-3px); box-shadow:0 16px 30px -18px rgba(43,13,24,.35) }
  .art { position:relative; height:150px; display:grid; place-items:center }
  .art svg { height:122px; width:auto }
  .chip { position:absolute; top:12px; left:12px; background:#fff; font-size:12px; font-weight:800; letter-spacing:.03em; border-radius:999px; padding:5px 10px }
  .body { padding:16px 18px 18px; display:flex; flex-direction:column; flex:1 }
  .card h3 { margin:0 0 6px; font-size:18px; line-height:1.25 }
  .card p { margin:0 0 16px; color:var(--muted); flex:1; font-size:15px }
  .btn { display:flex; justify-content:center; gap:6px; background:var(--ink); color:#fff; text-decoration:none; font-weight:700; border-radius:14px; padding:12px; transition: background .15s ease }
  .btn:hover { background:var(--accent) }
  .deadline { margin:48px 0 0; border-radius:26px; padding:28px; background:linear-gradient(120deg,#9d1748,#c2185b); color:#fff; display:flex; gap:20px; align-items:center; justify-content:space-between; flex-wrap:wrap }
  .deadline h2 { color:#fff; font-size:clamp(24px,3.4vw,32px) } .deadline p { margin:6px 0 0; color:#ffd6e2 }
  .deadline a { background:#fff; color:var(--accent-dk) }
  .faq { margin-top:48px } .faq details { background:#fff; border:1px solid var(--line); border-radius:16px; padding:16px 18px; margin-top:10px }
  .faq summary { cursor:pointer; font-weight:700 } .faq p { margin:10px 0 0; color:var(--muted) }
  footer { border-top:1px solid var(--line); text-align:center; font-size:13px; color:var(--muted); padding:28px 20px 40px }
  @media (max-width: 760px) {
    .hero-in { grid-template-columns:1fr; padding-top:32px } .hero-art { max-width:360px; width:100%; margin:0 auto; order:-1 }
    .steps { grid-template-columns:1fr } .lede { font-size:17px }
  }
</style>
</head>
<body>
<div class="topbar">As an Amazon Associate I earn from qualifying purchases. <a href="#disclosure">How this site works</a></div>
<header class="hero">
  <div class="hero-in">
    <div>
      <span class="eyebrow">Updated ${new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
      <h1 class="serif">Dress your <em>desk goose</em> for every season.</h1>
      <p class="lede">Valentine's outfits, the goose itself, full-year outfit sets and other funny office gifts, picked for strong reviews and rechecked every month.</p>
      <div class="ctas">
        <a class="cta primary" href="#valentine">Shop Valentine's outfits</a>
        <a class="cta ghost" href="#goose">Get a goose first</a>
      </div>
    </div>
    <div class="hero-art">
      <span class="sticker s1">🪿 7-inch</span>
      <svg viewBox="30 -10 280 330" role="img" aria-label="Illustration of a desk goose wearing a heart">${goose({ accessory: 'heart' })}</svg>
      <span class="sticker s2">Be mine?</span>
    </div>
  </div>
</header>
<nav aria-label="Sections"><div class="in">${sections.map(s => `<a href="#${s.id}">${esc(s.label)}</a>`).join('')}</div></nav>
<div class="steps">
  <div class="step"><b>1</b><h3>Pick a goose</h3><p>The 7-inch desk goose is the size most outfits are made for.</p></div>
  <div class="step"><b>2</b><h3>Choose an outfit</h3><p>Start with Valentine's, or get a set that covers the whole year.</p></div>
  <div class="step"><b>3</b><h3>Swap every season</h3><p>A new look each holiday keeps the office guessing.</p></div>
</div>
<main>${sections.map(s => `
  <section class="shelf" id="${s.id}">
    <div class="shelf-head"><div><h2 class="serif">${esc(s.title)}</h2><p class="sub">${esc(s.sub)}</p></div></div>
    <div class="grid">${cards(s)}
    </div>
  </section>`).join('')}
  <div class="deadline">
    <div><h2 class="serif">Planning a Valentine's surprise?</h2><p>Check the delivery date on Amazon before you order. Early February is the safe zone.</p></div>
    <a class="cta" href="#valentine">See Valentine's picks</a>
  </div>
  <section class="faq" aria-label="Questions">
    <h2 class="serif">Good questions</h2>
    ${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n    ')}
  </section>
</main>
<footer id="disclosure">
  <p>${esc(cfg.siteTitle)} is reader-supported. As an Amazon Associate I earn from qualifying purchases. If you buy through a link here, I may earn a small commission at no extra cost to you.</p>
  <p>Prices and availability change, so check Amazon for current details. Not affiliated with or endorsed by any brand listed. Picks reviewed ${new Date().toISOString().slice(0, 10)}.</p>
</footer>
</body>
</html>`;
fs.mkdirSync(path.join(dir, 'docs'), { recursive: true });
fs.writeFileSync(path.join(dir, 'docs', 'index.html'), html);
console.log('docs/index.html written (' + products.length + ' products, tag ' + cfg.associateTag + ')');

// ---------- Pinterest pins (1000x1500) ----------
const pins = [
  { id: 'valentine-outfits', bg: '#7a1030', fg: '#fff', hi: '#ffd1dc', l1: "Valentine's Outfits", l2: 'for Your Desk Goose', sub: 'Hearts, bows and red dresses for Feb 14', acc: 'heart', anchor: 'valentine' },
  { id: 'coworker-gift', bg: '#fff5f7', fg: '#7a1030', hi: '#c2185b', l1: 'The Coworker Gift', l2: 'Everyone Wants: A Goose', sub: 'The 7-inch desk goose, explained', acc: 'bow', anchor: 'goose' },
  { id: 'year-of-outfits', bg: '#1f3b2d', fg: '#fff', hi: '#ffd166', l1: 'A Whole Year of', l2: 'Goose Outfits in One Box', sub: '8-outfit seasonal sets', acc: 'party', anchor: 'sets' },
  { id: 'office-gifts', bg: '#fff8e6', fg: '#3d1020', hi: '#c2185b', l1: 'Funny Office Gifts', l2: 'Coworkers Actually Want', sub: 'The goose, the screaming goat and more', acc: 'hat', anchor: 'office' },
  { id: 'desk-needs-goose', bg: '#e8f1fb', fg: '#14365a', hi: '#c2185b', l1: 'Your Desk Needs', l2: 'a Goose. Here\u2019s Why.', sub: 'The internet\u2019s favorite desk buddy', acc: '', anchor: 'goose' },
  { id: 'winter-goose', bg: '#f3f6f8', fg: '#14365a', hi: '#2e7d32', l1: 'Cozy Winter Outfits', l2: 'for Your Desk Goose', sub: 'Scarves and sweaters for cold months', acc: 'scarf', anchor: 'sets' },
];
const pinSvg = p => `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500" viewBox="0 0 1000 1500">
<rect width="1000" height="1500" fill="${p.bg}"/>
<text x="500" y="170" text-anchor="middle" font-family="Georgia, 'DejaVu Serif', serif" font-weight="700" font-size="76" fill="${p.fg}">${esc(p.l1)}</text>
<text x="500" y="262" text-anchor="middle" font-family="Georgia, 'DejaVu Serif', serif" font-weight="700" font-size="70" fill="${p.hi}">${esc(p.l2)}</text>
<circle cx="500" cy="780" r="380" fill="${p.hi}" opacity="0.14"/>
${goose({ x: 140, y: 420, s: 2.4, accessory: p.acc })}
<text x="500" y="1280" text-anchor="middle" font-family="Arial, 'DejaVu Sans', sans-serif" font-size="40" fill="${p.fg}">${esc(p.sub)}</text>
<rect x="250" y="1330" width="500" height="96" rx="48" fill="${p.hi}"/>
<text x="500" y="1392" text-anchor="middle" font-family="Arial, 'DejaVu Sans', sans-serif" font-weight="700" font-size="38" fill="${p.bg}">See the picks \u2192</text>
</svg>`;
fs.mkdirSync(path.join(dir, 'docs', 'pins'), { recursive: true });
for (const p of pins) fs.writeFileSync(path.join(dir, 'pins', p.id + '.svg'), pinSvg(p));
fs.writeFileSync(path.join(dir, 'pins', 'pins.json'), JSON.stringify(pins.map(({ id, l1, l2, sub, anchor }) => ({ id, title: `${l1} ${l2}`, sub, anchor })), null, 2));

(async () => {
  let chromium;
  try { ({ chromium } = require('playwright')); } catch { console.log('Playwright not found: pin SVGs written, PNG export skipped.'); return; }
  const browser = await chromium.launch();
  for (const p of pins) {
    const page = await browser.newPage({ viewport: { width: 1000, height: 1500 } });
    await page.setContent(`<html><body style="margin:0">${pinSvg(p)}</body></html>`);
    await page.screenshot({ path: path.join(dir, 'docs', 'pins', p.id + '.png') });
    await page.close();
  }
  await browser.close();
  console.log(pins.length + ' pin images written to docs/pins/');
})();
