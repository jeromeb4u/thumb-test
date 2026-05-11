# ThumbTest — Product Specification

## 1. Concept & Vision

ThumbTest is an A/B testing platform for YouTube creators. Instead of guessing which thumbnail will perform better, creators upload two options and get them in front of 100 real, opted-in viewers matched to their target audience. Within 24 hours, they receive a clear winner with click-through data and demographic breakdown. The vibe: experimental, data-driven, trustworthy — like a lab for creators who take their craft seriously.

## 2. Design Language

**Aesthetic:** Clean SaaS with an experimental edge — think Linear meets Notion. Data-forward, minimal, precise.

**Color Palette:**
- Background: `#f8fafc`
- Surface: `#ffffff`
- Border: `#e2e8f0`
- Primary: `#1d4ed8` (blue — trust, action)
- Secondary: `#059669` (green — winner, success)
- Success: `#16a34a`
- Text: `#0f172a`
- Muted: `#64748b`

**Typography:** Inter (Google Fonts) — clean, modern, data-friendly.

**Spatial System:** Generous whitespace, 8px base grid, sections with 96px vertical padding.

**Motion:** Subtle entrance animations, hover state transitions (150ms ease), scroll-triggered reveals for sections.

**Visual Assets:** Lucide React icons, abstract gradient accents, geometric shapes for the experimental feel.

## 3. Layout & Structure

```
NavBar          → Logo | How It Works | Pricing | Login | Start Testing
Hero            → Headline + subheadline + CTA buttons + mock dashboard preview
Test Preview    → 3-step mock: upload → A/B split → winner badge + demographics
Features Grid   → 6 features in responsive grid (3×2)
How It Works    → 4-step horizontal flow with numbered steps
Stats Bar       → 3 key metrics: tests run, creators, avg CTR lift
Testimonials    → 3 creator cards with avatar, quote, CTR improvement
Pricing         → 3-column pricing cards (Starter / Growth / Pro)
CTA             → Final call-to-action banner
Footer          → Logo + links + copyright
```

**Responsive Strategy:** Mobile-first. Single column on mobile, multi-column on md+.

## 4. Features & Interactions

**Navbar:** Sticky on scroll. Logo links home. Smooth scroll to sections. CTA button pulses subtly. Mobile: hamburger menu.

**Hero:** Large headline with gradient text accent. Two CTAs: "Start Testing Free" (primary) and "See How It Works" (secondary). Background: subtle radial gradient.

**Test Preview:** Animated mock showing the 3-step flow. Thumbnails slide in, split, then winner badge animates in.

**Features Grid:** Each card has icon, title, description. Hover: subtle lift shadow.

**How It Works:** Step cards with connecting line. Numbered badges. Step icons animate on scroll.

**Stats Bar:** Animated counters on scroll-into-view.

**Testimonials:** Star ratings, avatar images, name + channel, quote.

**Pricing:** Highlighted "Growth" plan. Feature checklists. CTA buttons per plan. Hover: border highlight.

**CTA Banner:** Bold headline, gradient background, single CTA button.

**Footer:** Minimal. Logo, nav links grouped, social icons, copyright.

## 5. Component Inventory

| Component | States |
|---|---|
| NavBar | default, scrolled (shadow), mobile-open |
| Button (primary) | default, hover (scale 1.02), active, disabled |
| Button (secondary) | default, hover (bg fill), active |
| Feature Card | default, hover (lift shadow) |
| Pricing Card | default, highlighted (Growth), hover |
| Testimonial Card | default |
| Step Card | default, in-view (animated) |
| Stats Counter | idle, counting |
| Badge | winner (green), loser (muted) |

## 6. Technical Approach

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (`@import "tailwindcss"` + `@theme {}`)
- **Icons:** Lucide React
- **Fonts:** Inter via next/font/google
- **Build:** `next build` → static/SSG pages
- **Deploy:** Vercel CLI with provided token

## 7. Pricing Tiers

| Tier | Price | Tests/mo | Viewers | Demographics | API |
|---|---|---|---|---|---|
| Starter | $0/mo | 1 | 50 | No | No |
| Growth | $19/mo | 5 | 100 | Yes | No |
| Pro | $49/mo | Unlimited | 500 | Yes | Yes |

## 8. Sections Detail

### NavBar
- Logo: "ThumbTest" wordmark with play icon
- Links: How It Works, Pricing, Login
- CTA: "Start Testing" button

### Hero
- Headline: "Test your thumbnails. Before you publish."
- Sub: "ThumbTest puts your thumbnails in front of 100 real viewers and tells you which one wins — with demographic breakdown in 24 hours."
- CTAs: "Start Testing Free" + "See How It Works"

### Test Preview
- Step 1: Upload zone with two thumbnail slots
- Step 2: A/B split screen showing both thumbnails
- Step 3: Winner badge (green check) + demographic bars (Age 18-24, 25-34, 35+)

### Features (6)
1. Real Viewer Panel — opted-in viewers matched to your niche
2. Demographic Breakdown — age, gender, location data
3. 24-Hour Results — fast turnaround, no waiting weeks
4. Platform-Specific Testing — test on YouTube, TikTok, or both
5. Click-Through Measurement — precise CTR, not vanity metrics
6. Side-by-Side Comparison — both thumbnails shown simultaneously

### How It Works (4 steps)
1. Upload Thumbnails — drag & drop two options
2. Set Audience — choose demographics and niche
3. A/B Test Runs — 100 real viewers, split 50/50
4. Get Winner — report with full demographic breakdown

### Stats Bar
- "12,400+ Tests Run" | "8,200+ Creators" | "23% Avg CTR Lift"

### Testimonials
1. Sarah Chen (Cooking, 340K subs) — "My CTR went up 31% after switching to the winner thumbnail."
2. Marcus Webb (Tech reviews, 89K subs) — "Finally, data-driven thumbnails instead of guessing."
3. Priya Nair (Fitness, 1.2M subs) — "I run every thumbnail through ThumbTest now. Worth every cent."

### Pricing Cards
- Starter: $0 — 1 test/mo, 50 viewers, basic reports
- Growth: $19/mo — 5 tests/mo, 100 viewers, demographics (highlighted)
- Pro: $49/mo — unlimited, 500 viewers, demographics, API access

### CTA
- "Ready to stop guessing?"
- "Start Testing Free — No credit card required."
- Button: "Get Started"

### Footer
- Logo + tagline
- Links: Features, Pricing, How It Works, Blog, Privacy, Terms
- Social: Twitter, YouTube, Discord
- Copyright: © 2026 ThumbTest. All rights reserved.
