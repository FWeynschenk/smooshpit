# Smoosh Pit

Mobile-first physics merge game with a full free-to-play economy. Drop jelly monsters into a beast's mouth; two of the same size smoosh into a bigger one. 100 tuned levels on a winding map through ten worlds, then 41-100 repeat with new drops, plus an endless mode.

| World | Levels | In the pit |
| --- | --- | --- |
| Sunny Dunes | 1-10 | Normal |
| Mossy Wood | 11-20 | Bouncy mushrooms |
| Soggy Reef | 21-30 | Underwater: slow and drifting |
| Frosty Peaks | 31-40 | Slippery |
| Popcorn Volcano | 41-50 | Every merge blasts its neighbours |
| Cheese Moon | 51-60 | Low gravity |
| Salty Galleon | 61-70 | The ship rolls from side to side |
| Ticking Works | 71-80 | Turning paddles |
| Spooky Manor | 81-90 | Portals |
| Windy Fair | 91-100 | Gusts of wind |

| Level type | Goal |
| --- | --- |
| Smoosh up | Make certain jellies |
| Star power | The same, with stars that smoosh with anything |
| Point hunt | Reach a score with combos |
| Rescue | Open shells by smooshing next to them |
| Rock breaker | Smash rocks the same way, or with bombs |
| Egg run | Clear a way down for the eggs |
| Rush | Unlimited drops against the clock |
| Big mix | Big jellies, with stars and bombs |
| Double job | Two goals at once, every fifth level |
| Pest fight | Beat the world's pest, every tenth level |

![Smoosh Pit](preview.jpg)

Static files, no build step. Run with `npm start` and open http://localhost:3011.

**Payments and ads are test stand-ins.** No money moves until `src/money.js` is connected to real providers.

## Where the money comes from

| Moment | Offer |
| --- | --- |
| Out of drops, or too full | +5 drops for 900 coins, or +3 once for a video |
| Out of lives (5, one back every 25 min) | Refill for 900 coins, or a video |
| Stuck mid-level | Pop, Grow, Shake boosters (two free of each) |
| After a win | Video to double the coins |
| Every third win from level 10 | Ad break, removed by No ad breaks or the starter pack |
| Level 6 | Starter pack, once per player, 48 hours |
| Monthly | Season pass, 20 steps |
| Every win from level 8 | Piggy bank fills, paid to open |
| Any time | Coin packs, skins |

Pulling players back: the map (a gift halfway through each world, treasure at each beast, three stars per level to go back for), daily gift, win streak bonus drops, season steps, lives timer.

## Left out on purpose

Countdowns that restart, invented discounts or buyers, rigged drops, paid loot boxes, renewing subscriptions, hidden prices or hidden "no" buttons. `npm test` fails if a value claim in the shop stops being true.

## Before going live

- Payment provider plus a server that confirms payments and stores balances. Saves are in the browser now, so anyone can edit their coins.
- Rewarded and interstitial ads from an ad network, with a consent screen where the law asks for one.
- Terms, privacy policy, refund and withdrawal handling, VAT, and an age check: rules on selling to children are strict.
- Set `LIVE = true` in `src/money.js`. This hides the test tools and the test notices.

## Publishing

Goes to https://flwe.nl/smooshpit/. Copy `index.html`, `style.css`, `preview.jpg` and `src/` to `Fweynschenk.github.io/astro/public/smooshpit/`, run `npm run build` in `astro/`, then commit and push `astro/public/smooshpit` and `docs/smooshpit`.

## Files

- `src/data.js` every price, reward and timer
- `src/money.js` payments, ads, analytics events (pushed to `dataLayer`)
- `src/worlds.js` the ten worlds and their physics, `src/scenery.js` how they look, `src/map.js` the map
- `src/levels.js` level rules and target win rates, `src/budget.js` drops per level (generated)
- `src/sim.js` physics, `src/run.js` one attempt at a level, and the bot
- `src/draw.js` renderer, `src/audio.js` sound, `src/ui.js` dialogs and icons, `src/shop.js` shop and offers, `src/save.js` save and clocks, `src/main.js` game flow

## Tools

- `npm run tune 100` plays each level 100 times with a bot and sets the limits (about two minutes). `npm run tune 100 rush,80` redoes only those level types or numbers. Run it after changing physics or levels.
- `npm test` syntax, physics, draw odds, shop claims
