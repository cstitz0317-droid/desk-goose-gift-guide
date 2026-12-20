# Desk Goose affiliate business

You never touch a product. Pinterest pins send people to a gift-guide page, the page links to Amazon, and Amazon pays you a commission on purchases.

```
Pinterest pins (docs/pins/*.png)  →  Gift guide page (docs/index.html)  →  Amazon (your affiliate tag)
```

## Files
| File | What it is |
|---|---|
| `products.json` | The 17 picks (Valentine's outfits, the goose, outfit sets, office gifts) with why each was picked |
| `config.json` | Your Amazon tag and site address. Fill these in. |
| `build.js` | Builds the page and the 6 pin images: `node build.js` |
| `schedule.js` | Builds `pinterest-bulk-upload.csv`, 30 days of daily pins: `node schedule.js 2027-01-05 30` |
| `docs/` | The finished website. GitHub Pages serves this folder. |

## One-time setup (about 1 hour, only you can do these)
1. **Publish the site.** In the GitHub repo: Settings → Pages → Source: *Deploy from a branch* → branch `main`, folder `/docs` → Save. After a minute the site is live at `https://YOUR-USERNAME.github.io/REPO-NAME/`.
2. **Join Amazon Associates** at affiliate-program.amazon.com. List the site address and your Pinterest profile. Amazon reviews the account after your first **3 qualifying sales within 180 days**. If that doesn't happen, the account closes and you can reapply.
3. **Fill in `config.json`** with your tracking tag (like `yourname-20`) and the site address, then run `node build.js` and `node schedule.js` and republish.
4. **Pinterest:** create a free business account and three boards: *Desk Goose Outfits*, *Funny Coworker Gifts*, *Desk Goose Ideas*. Add the site in Pinterest settings as a claimed website.
5. **Post the pins.** Bulk upload isn't offered on this Pinterest account, so pins go out through one-click links: `https://www.pinterest.com/pin/create/button/?url=PAGE&media=IMAGE&description=TEXT` (all three URL-encoded). The link opens Pinterest with the image, website link and description filled in; pick the board, add the title and save or schedule. Don't use "Save from URL" with the image address: Pinterest then locks the pin's link to the .png instead of the website. (`pinterest-bulk-upload.csv` is kept only in case bulk upload becomes available.)

## Pin log
- 20 Dec 2026: 6 pins (one per image in docs/pins/) posted/scheduled one day apart, 20–25 Dec. Each links to the matching gift-guide section.

## Rules you must follow
- **Disclosure:** the page carries Amazon's required statement ("As an Amazon Associate I earn from qualifying purchases"), and every pin description ends with `#affiliate`. Keep both.
- **No Amazon photos or copied listing text.** Amazon only allows its product images through its own link tools (SiteStripe or its API). The pins use our own goose illustration for that reason.
- **No prices on the page.** Amazon doesn't allow showing prices unless they update automatically, so the page says "See it on Amazon" instead.
- Don't click your own links to buy, and don't ask friends to buy through them only to trigger sales. Amazon closes accounts for that.

## Weekly routine (about 15 minutes)
1. Copy these numbers: Amazon Associates (clicks, orders, earnings) and Pinterest Analytics (impressions, outbound clicks per pin).
2. Send them to Claude for the weekly review: which pins and products to keep, what to replace, the next batch of pins.
3. Rebuild and re-upload when products or pins change.

Every month, ask Claude to re-check the picks (ratings, availability) and swap out anything that's dropped. Seasonal themes after Valentine's: St. Patrick's Day (17 Mar), Easter, spring.

## What to expect
Commissions on home and toy items are a few percent of the sale (check Amazon's current rate table). A $20 goose might earn you around $0.60. Early earnings are small: 100 orders a month would be roughly $50–100. Pinterest usually takes weeks to months to send steady traffic. The setup costs $0, so the risk is your time.

Picks and ratings were checked on Amazon US on 19 December 2026. Listings change, so re-check before publishing.
