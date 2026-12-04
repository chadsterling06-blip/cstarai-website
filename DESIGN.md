# DESIGN.md: cstarai.org rebuild (DESIGN LOCK v2, rough build)

> **v2 change (Chad, 2026-12-04):** this is a *portfolio* that proves CSTAR is legit, not a lead-gen page.
> The hero is pure eye candy: a three.js scene with an iridescent CSTAR star, floating glossy shapes and
> glitter over a warm sunset sky. Mouse parallax, click to burst, scroll to scatter. Colors are warmer and
> more inviting: forge orange stays the anchor, joined by coral #FF7A59, peach #FFB38A, pink #FF8FB8,
> lilac #B69CFF, sky #7FD1FF, sun #FFC94D and mint #7FE0C2. The base moves from charcoal to warm night
> plum #1A1422, and the paper band to cream #FFF1E2. Generic Unsplash stock photos stand in for real ones
> until Chad's own photos arrive. Work comes right after the hero. Where this note conflicts with v1
> below, v2 wins. Chad OK'd showing Weaver Electric as a named live client (2026-12-04, 11:33 AM CT). Julian La Barre, CFI is named on the flight-school card as a SAMPLE site, not a client: Chad is still doing outreach with him (11:43 AM CT). Chad OK'd naming Chrissy's LaFrance Candle Co. too (11:36 AM CT). At 11:38 AM CT Chad confirmed she's a client, so the card is tagged Live client. There's no public LaFrance site to link to yet. Everything else in v1 (honest copy, empty proof slot, no fake social proof) still holds.

> **v2.1 (Chad, 2026-12-04 noon):** the scroll effects on the photos were "super weird", so they're gone: no parallax
> slide/zoom, no speed-up on the photo strip, no tilt on strip photos. Added a page-wide backdrop: the hero's small floating
> shapes only (no star) on a fixed canvas behind all content (z-index -1). It fades in to 55% opacity with a 0.8px blur
> once the hero leaves, drifts at parallax speed with scroll, and wraps forever. Cream bands cover it by design.
> Reduced motion gets one static frame.

## v1 (original lock, kept for reference)

Status: LOCK v1, written 2026-12-04 by Claude Code from Anhelo's brief (shared channel, Dec 4 11:02 AM CT).
Waiting on Chad's verdict. The build reads this file as written. A change needs a new lock version
that Chad approves. The 5-Star Gate applies from start to finish.

## 1. What this site is

CSTAR's own front door. It's a trades site, so it follows the trades doctrine:
**the business comes first, the explanation sits in the middle, and the interactive playground comes last.**

- **Line on the door:** "We Build. We Teach. You Win."
- **Positioning:** CSTAR deploys call-getting systems into local trade shops (HVAC, plumbing,
  electrical) in Baldwin County, AL. The framing is deployment. Nobody here sells "AI."
- **Offer (from MARKETING-BRAIN §1):** $497 one-time 21-day cold-start sprint. $299/mo continuation
  ONLY if the day-21 readout earns it. Client ad budget is $150 Meta / $150 Google Search, paid by the
  client straight to the platforms. No contract, no per-lead fees, no shared leads. No free pilot.
- **Proof (from §2):** the headline number slot stays EMPTY until the Weaver readout. Interim line:
  "Your own calls. Tracked one by one. Nobody else's." Honest status line: "First shop is running as
  a pilot now. Readout at day 21."
- **Contact:** chad@cstarai.org · (251) 272-0883. Chad calls back personally.

### Removed from the old site (never return without a real record)
"100+ Local Businesses Served", "500+ Leads Captured Monthly", "98% Client Satisfaction",
"500+ Businesses Transformed", "10K+ Professionals Trained", the three testimonials (Mike Rodriguez,
Sarah Johnson, David Williams), the $97/$297 tiers, the every-sector list (healthcare, finance,
retail, manufacturing), and AI phone answering as the lead offer.

### Never on the page
Guarantee/refund language, missed-call text-back or "answered in under a minute" promises,
"insured," borrowed or rounded results, and lead counts. CANDIDATE call-kit addenda (PMM pain
list, Casey Apex, Haupt close, quantified-loss close) are not used as copy.

## 2. Palette (exact hexes, no drift)

| Role | Hex | Use |
|---|---|---|
| Charcoal base | #141414 | Page background, hero |
| Charcoal surface | #1E1E1E | Panels, cards |
| Charcoal raised | #2A2A2A | Hover, raised states, board grid |
| Hairline | #333333 | Borders, rules |
| Forge orange | #FF6600 | Primary accent: CTAs, the current on the board, cursor, focus |
| Forge hot | #FF8A3D | Hover on orange, lit wire glow |
| Forge dim | rgba(255,102,0,0.12) | Tinted fills |
| Warm white | #F4F1EC | Headlines, body on dark |
| Muted | #A3A3A3 | Secondary copy, labels |
| Paper | #EFEBE4 | The light "informational middle" band |
| Ink | #161616 | Text on paper |

Rule: forge orange is the only accent. No second hue. Orange text on charcoal only at 18px+ or bold.

## 3. Type

- **Display:** Archivo (variable, self-hosted), weight 800, width 112%, leading 0.92, tracking -0.02em.
  H1 `clamp(44px, 8.4vw, 128px)`. H2 `clamp(34px, 5vw, 72px)`.
- **Body:** Archivo 400/500, width 100%, 17px/1.6 (16px on phones), warm white at 88%.
- **Labels/data:** JetBrains Mono 400/500, uppercase, 12px, tracking 0.14em. This is the voice of the
  readout and the job ticket.
- Two families total. `font-display: swap`. No Google Fonts request (everything is self-hosted).

## 4. Space and components

- 8px base. Section padding `clamp(88px, 12vw, 168px)` vertical. Content max 1240px, 24px gutters
  on phones and 40px on desktop.
- Radius: 4px on controls and 10px on panels. Square corners win: this is a shop, not an app.
- **Header:** fixed, 64px, charcoal at 82% with an 12px backdrop blur. Logo left, three anchors, and
  the **Call button is always visible on the right** (orange, tap-to-call). It is never hidden by an
  effect, never dimmed, and never moved.
- **Phone call bar:** under 720px, a fixed bottom bar with Call · Email (52px high, safe-area padded).
- **Buttons:** primary is orange fill with charcoal text, 52px high, and 1px lift + glow on hover.
  Secondary is a 1px warm-white 30% outline.
- **Job-ticket card** (offer block): paper on charcoal, perforated top edge (CSS radial mask),
  mono line items, and a dashed rule above the total.

## 5. Page order (trades doctrine)

1. **Hero (business first):** the door line, one sub line, Call + "See the sprint" CTAs, and the
   service-area chip "HVAC · Plumbing · Electrical · Baldwin County, AL".
2. **The problem:** three plain lines in the owner's terms. On a job, phone rings, nobody picks up.
   Slow months. Ads you can't tell worked. No numbers.
3. **What we deploy (informational, paper band):** three parts: the site, the tracked number, and
   the ad flight. Each part has one honest caveat where one applies ("direct dials of your own number
   aren't tracked; we say so").
4. **The 21 days:** horizontal timeline: Sold → Onboarded → Live → First tracked calls → Day-21
   readout → Continue only if earned. Phones get it as a vertical list.
5. **We Build. We Teach. You Win.:** three columns. *Teach* means the readout walks you through every
   call, what it cost, and what booked. No course/Skool offer here.
6. **The price (job ticket):** $497 / $299 only if earned / $150 + $150 client-paid / the no-list.
7. **Proof slot:** an EMPTY number frame with a dashed outline and "[ — ] tracked calls in 21 days"
   placeholder. Copy: the first shop is running as a pilot, readout at day 21, and the number goes
   here when it's real.
8. **Signature moment: the Deploy Board (interactive finale).** See §6.
9. **Contact:** "Chad calls back personally." Phone, email, and the area served. Then a footer.

## 6. The signature moment: the Deploy Board

An electrician's board for the system. The visitor picks a **trade** (HVAC / Plumbing / Electrical)
and **one job type** (three per trade). The board wires itself up in four nodes:
**Ad → Site → Tracked line → Your phone**, with a fifth node, **Day-21 readout**, below it.

- Each node is a card. Its contents swap to match the choice: the ad card shows the campaign name in
  the settled convention `CSTAR: <Trade> Sprint <Month Year>` and a neutral headline line. The site
  card shows the job-matched page title. The tracked line shows `(251) XXX-XXXX` masked, never a
  real number. The phone card says "You answer. No robot calls anybody." The readout card shows
  empty column headers (Date · Source · Job · Booked?) with no rows: "fills in with your calls."
- **Current flow:** SVG wires between the nodes. On selection, a forge-orange pulse travels the
  wires node to node, and each node lights as the pulse arrives.
- Numbers: wire draw 700ms per segment, `power3.inOut`; node light 220ms `power2.out` at pulse
  arrival; segment stagger 140ms; idle ambient pulse every 3.2s along the full path (opacity
  0 → 0.9 → 0); card content swap is a 160ms fade-out, then a 240ms fade+8px rise.
- No numbers or results are ever shown. The board explains the mechanism only.
- Keyboard: the choices are real radio buttons. The board is `aria-live="polite"` with a one-line
  text summary.

## 7. Motion (numbers, GSAP + Lenis)

- Lenis: `lerp 0.11`, wheel multiplier 1. Native touch scroll (no smoothing on touch). No scroll-jacking,
  no pinned scrub anywhere.
- Section reveal: elements `[data-rise]` go from 24px down and opacity 0 to rest, 720ms
  `power3.out`, stagger 70ms, triggered at `top 82%`, once.
- Hero load: the H1 lines rise 100% → 0 inside an overflow mask, 900ms `expo.out`, stagger 90ms.
  The sub line and CTAs fade in 500ms after a 350ms delay.
- Hero ambient: a slow forge-glow radial behind the H1 drifts 12s `sine.inOut` yoyo. Opacity ≤ 0.35.
- Timeline: the connector line scales X 0 → 1 over 1100ms `power2.inOut` when it enters. Steps tick
  on at 120ms stagger.
- Buttons: 180ms transform/box-shadow. Links: underline draws left→right in 240ms.
- **Cursor layer (§41):** only with `(pointer:fine)`. An 8px orange dot follows exactly, and a 36px
  ring follows with a 0.18 lerp. Over links/buttons the ring grows to 56px and fills at forge dim.
  It's hidden on touch and keyboard-only use (Tab hides it until the next mousemove).
- **Reduced motion:** no Lenis, no reveals (content is visible at load), no hero rise, no ambient
  glow, no cursor ring. The board swaps instantly and wires draw as a static lit line.
- **No-JS:** all content is visible. The board renders its HVAC default with static wires.

## 8. Budget

- No framework. HTML + one CSS block + one JS file + vendored GSAP/ScrollTrigger/Lenis (~140 KB).
- Fonts are ~135 KB total, woff2, self-hosted. No images are needed for v1 (charcoal + type + SVG).
- First paint ≤ 2.0s on a mid-range phone on 4G. Total transfer ≤ 400 KB.

## 9. Gate checklist for this build

1. Lock first ✔ (this file). 2. Repo build ✔. 3. Screenshots desktop 1440×900 + phone 390×844 in
`/screenshots`, plus reduced-motion and no-JS. This is v1, so there's no prior approved reference.
These shots become the reference after Chad's verdict. 4. GSAP + Lenis ✔. 5. Phone-real checks.
6. One signature moment + cursor layer. 7. Delivered as "ready for your verdict." No deploy and no
DNS change without Chad's tap. See MIGRATION.md.

> **v2.2 (2026-12-04 afternoon, cross-reference pass):** after comparing against agency and freelancer portfolio patterns:
> Weaver's card shows a real screenshot of his live site. A new "From the field" section shows 5 real Weaver job photos
> (shown with Kevin's OK through Anhelo). Captions describe only what is Weaver's work. There's a "Want one like these?" call CTA after the work.
> A founder section ("One owner. One phone number.") has a placeholder until Chad sends a photo. A 6-question FAQ answers from settled offer facts only.
> Anhelo's trades-first line is in the contact area and the FAQ. The jeweler concept card uses the chain demo still and stays unnamed.
> Meta adds canonical, an absolute og:image (1200×630 Weaver site shot) and a twitter card. Not used: weaver-21 (the panel beside the plug isn't
> Weaver's), the salon panels (salon isn't a client), and the candle stand-in (not Chrissy's).

> **v2.3 (same afternoon, Anhelo's 11:47 + 11:52 entries):** Chad said "it doesn't need that much Kevin stuff, it's my portfolio."
> The 5-photo field strip became a compact Weaver case study (problem → what we built → where it stands, results after day 21) with 3 photos:
> barn lighting, Kevin on the generator inlet, and the labeled panel. The founder block is now in Chad's voice (electrician at Weaver by day, per Anhelo) and still needs his photo.
> "Chad replies within one business day" sits by contact. The hero chip reads "Trades first · Baldwin County, AL". The stock strip went from 7 photos to 4.

> **v2.4 (Chad, same day): "rival theirs and simplify, it's very long."** Cut the stock people strip, the problem section, Build/Teach/Win,
> and the empty proof slot (the case study now carries "results after day 21"). New order: hero → work → Weaver case study → founder →
> how a sprint works (no stock photos) → price → deploy board → FAQ (4) → contact. Section padding is tighter. Desktop went from 12,914px to 8,444px.
> Julian's card is recolored to a daytime sky with a visible white plane and sun, and the sample tag is now sky blue so it reads on dark.
