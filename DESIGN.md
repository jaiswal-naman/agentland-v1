# AgentLand V1 — Ultra-Premium Dark Mode Design

## Research Synthesis (12 Agents)

### Design Direction: "The Neural Network"
A cinematic dark-mode experience inspired by Linear, Raycast, and Stripe.
One hero gimmick executed perfectly: animated particle/data-flow network representing AI discovering automation opportunities.

### Color System (5-Layer Dark)
```
Base:      #09090B  (near-black, slight cool tint)
Surface 1: #111113  (cards, nav)
Surface 2: #1A1A1F  (elevated cards)
Surface 3: #232329  (popovers, hover)
Surface 4: #2A2A32  (active states)

Text Primary:   #EDEDED  (off-white, never pure white)
Text Secondary:  #A1A1A1
Text Muted:      #666666
Text Faint:      #444444

Accent:     #6366F1  (indigo, 70% sat)
Accent Glow: rgba(99,102,241,0.15)
Violet:      #8B5CF6
Cyan:        #22D3EE
Emerald:     #10B981
Amber:       #F59E0B

Borders:     rgba(255,255,255,0.06)  default
             rgba(255,255,255,0.10)  hover
             rgba(255,255,255,0.15)  active
```

### Typography
- **Display**: Clash Display (Fontshare) — bold grotesk, 80-120px heroes
- **Body**: Space Grotesk (Google Fonts) — techy, distinctive
- **Mono**: JetBrains Mono — code blocks
- **Text weights**: Slightly heavier than light mode (bump +50)
- **Hierarchy**: 9-tier scale (Linear-style)

### Animation Stack
- **Smooth scroll**: Lenis
- **Scroll animations**: GSAP ScrollTrigger (pin, scrub, stagger)
- **Text reveals**: GSAP SplitText (char-by-char, word-by-word)
- **Micro-interactions**: Framer Motion (hover, gesture, layout)
- **3D**: R3F + drei (hero particle scene, lazy loaded)
- **Cursor**: Custom spotlight + magnetic buttons

### Section Blueprint (Film Acts)
```
ACT 1 — HOOK (100vh)
├── Hero: Animated particle network bg
├── Headline: SplitText char reveal
├── "Your company is full of automation. You just can't see it yet."
├── CTA with magnetic hover + glow
└── Cursor spotlight follows mouse

ACT 2 — TENSION (scroll-driven)
├── Stat Strip: 79% → 11% at 120px+ scale
├── Numbers animate on scroll (GSAP scrub)
└── "That gap. That's where AgentLand lives."

ACT 3 — RELEASE (pinned horizontal scroll)
├── How It Works: 4 phases scroll horizontally
├── Each phase: full visual + text
├── Connect → Discover → Build → Monitor
└── Colored accent per phase

ACT 4 — BUILD (section takeover)
├── Features: Glass cards on dark
├── Each feature gets visual product preview
├── Cursor spotlight on card borders
└── Staggered scroll reveals

ACT 5 — CLIMAX (conversion)
├── Free Audit: floating glass card
├── 3D perspective tilt
├── "See what you're leaving on the table"
└── Primary CTA with glow

ACT 6 — RESOLUTION
├── Founder: editorial, restrained
├── FAQ: glass accordion
├── Final CTA: particles reform
└── Footer: minimal
```

### Premium Details Checklist
- [ ] Film grain SVG noise overlay (3% opacity)
- [ ] Cursor spotlight (radial-gradient follows mouse)
- [ ] Magnetic buttons (spring physics)
- [ ] Glass cards (backdrop-filter blur + border glow)
- [ ] Gradient border follow on card hover
- [ ] SplitText character reveals on headlines
- [ ] Lenis smooth scrolling
- [ ] Scroll-linked parallax layers
- [ ] 120-200px section spacing (variable rhythm)
- [ ] Mono accent color applied < 5% surface area
- [ ] Off-white text hierarchy (EDEDED / A1A1A1 / 666)

### Tech Stack
- Next.js 16 + App Router
- Tailwind CSS v4
- GSAP + ScrollTrigger + SplitText (free since Webflow acquisition)
- React Three Fiber + drei (lazy loaded)
- Lenis smooth scroll
- Framer Motion (motion/react)
- shadcn/ui

### Performance Strategy
1. Server-render all text content (RSC)
2. Client components only for interactive parts
3. Dynamic import R3F with ssr: false
4. Progressive enhancement: content → animations → 3D
5. Lazy load video/heavy assets with IntersectionObserver
6. Target: LCP < 2.5s, CLS < 0.1
