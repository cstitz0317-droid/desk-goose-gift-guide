// Writes pinterest-bulk-upload.csv: one pin a day from START for DAYS days, rotating the 6 pin images
// with different titles and descriptions. Upload it in Pinterest: Create > Create Pin > Bulk create Pins.
// Usage: node schedule.js [START=2027-01-05] [DAYS=30]
const fs = require('fs'), path = require('path');
const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'config.json'), 'utf8'));
const pins = JSON.parse(fs.readFileSync(path.join(__dirname, 'pins', 'pins.json'), 'utf8'));
const start = new Date((process.argv[2] || '2027-01-05') + 'T18:00:00Z'); // 1pm US Eastern
const days = +(process.argv[3] || 30);
const base = cfg.siteUrl.replace(/\/?$/, '/');
const copy = {
  'valentine-outfits': {
    board: 'Desk Goose Outfits',
    titles: ["Valentine's Outfits for Your Desk Goose", "Desk Goose Valentine's Costume Ideas", "Dress the Office Goose for Valentine's Day", "Cute Valentine's Goose Outfits (7 Inch)", "Valentine's Desk Decor: Goose Edition"],
    desc: "Heart sweaters, red dresses and Cupid costumes for 7-inch desk geese. A funny, budget-friendly Valentine's gift for coworkers and goose lovers.",
    kw: 'desk goose outfit, valentine goose, desk goose valentines, porch goose outfit, valentine office decor'},
  'coworker-gift': {
    board: 'Funny Coworker Gifts',
    titles: ['The Coworker Gift Everyone Wants: A Desk Goose', 'Desk Goose Gift Idea for Coworkers', 'Funny Desk Gift: The 7-Inch Goose', 'Office Gift Idea: Get Them a Goose'],
    desc: 'The 7-inch desk goose is the office trend that keeps on giving: dress it up for every holiday. Here are the best-reviewed geese and outfits.',
    kw: 'desk goose, coworker gift, funny office gift, desk decor, gift for her'},
  'year-of-outfits': {
    board: 'Desk Goose Outfits',
    titles: ['A Whole Year of Desk Goose Outfits in One Box', 'Seasonal Desk Goose Outfit Sets', 'Desk Goose Outfits for Every Holiday'],
    desc: '8-outfit seasonal sets for 7-inch desk geese: a costume change for every holiday and season.',
    kw: 'desk goose outfits set, seasonal goose outfits, goose clothes, porch goose'},
  'office-gifts': {
    board: 'Funny Coworker Gifts',
    titles: ['Funny Office Gifts Coworkers Actually Want', 'Desk Gifts for the Coworker Who Has Everything', 'Office Gag Gifts That Get a Laugh'],
    desc: 'The desk goose, the screaming goat, a dumpster-fire mouse pad and more well-reviewed funny office gifts.',
    kw: 'funny office gifts, coworker gifts, desk toys, gag gifts, office humor'},
  'desk-needs-goose': {
    board: 'Desk Goose Ideas',
    titles: ['Your Desk Needs a Goose. Here\u2019s Why.', 'The Desk Goose Trend, Explained', 'Why Everyone Has a Goose on Their Desk'],
    desc: 'The 7-inch desk goose is the internet\u2019s favorite desk buddy. Pick one, then dress it for every season.',
    kw: 'desk goose, desk goose trend, office desk decor, cute desk decor'},
  'winter-goose': {
    board: 'Desk Goose Outfits',
    titles: ['Cozy Winter Outfits for Your Desk Goose', 'Desk Goose Winter Sweaters and Scarves', 'Winter Desk Goose Outfit Ideas'],
    desc: 'Scarves, sweaters and hats to keep the desk goose cozy through January and February.',
    kw: 'desk goose winter outfit, goose sweater, desk goose clothes, winter desk decor'},
};
// Valentine's-heavy rotation until Feb 10, then general.
const order = ['valentine-outfits', 'coworker-gift', 'winter-goose', 'valentine-outfits', 'desk-needs-goose', 'office-gifts', 'valentine-outfits', 'year-of-outfits'];
const anchor = Object.fromEntries(pins.map(p => [p.id, p.anchor]));
const q = s => '"' + String(s).replace(/"/g, '""') + '"';
const rows = [['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords'].join(',')];
const used = {};
for (let i = 0; i < days; i++) {
  const d = new Date(start.getTime() + i * 86400000);
  let id = order[i % order.length];
  if (id === 'valentine-outfits' && d > new Date('2027-02-10T23:59:59Z')) id = 'year-of-outfits';
  const c = copy[id]; used[id] = (used[id] || 0) + 1;
  const title = c.titles[(used[id] - 1) % c.titles.length];
  rows.push([q(title), q(base + 'pins/' + id + '.png'), q(c.board), '""', q(c.desc + ' #affiliate'), q(base + '#' + anchor[id]),
    q(d.toISOString().slice(0, 19)), q(c.kw)].join(','));
}
fs.writeFileSync(path.join(__dirname, 'pinterest-bulk-upload.csv'), rows.join('\n') + '\n');
console.log(`pinterest-bulk-upload.csv: ${days} pins from ${start.toISOString().slice(0, 10)}`);
