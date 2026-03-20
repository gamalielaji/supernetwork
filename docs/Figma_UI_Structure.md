# SuperNetwork — Figma UI/UX Structure

## Design System & Component Library

Use this document to build the Figma file. Each section maps to a Figma page/frame.

---

## Page 1: Design Tokens

### Colors
```
Background:      #030014
Card:            rgba(255,255,255,0.02)
Card Hover:      rgba(255,255,255,0.04)
Border:          rgba(255,255,255,0.08)
Border Light:    rgba(255,255,255,0.12)

Text Primary:    #e2e8f0
Text Secondary:  #94a3b8
Text Muted:      #64748b
Text Dim:        #475569

Accent (Mint):   #14F195
Purple:          #9945FF
Cyan:            #00D1FF
Warning:         #ffd740
Danger:          #ff5252
Info:            #448aff
Grant Green:     #69f0ae
Bounty Orange:   #ff6d00
Perk Pink:       #e040fb

Gradient:        linear-gradient(135deg, #14F195, #9945FF)
```

### Typography
```
UI Font:         Inter
Mono Font:       JetBrains Mono

Title:           22px / Bold / Inter
Heading:         16px / Bold / Inter
Subheading:      14px / SemiBold / Inter
Body:            12-13px / Regular / Inter
Label:           11px / Medium / Inter
Caption:         10px / SemiBold / JetBrains Mono (uppercase, letter-spacing: 0.12em)
KPI Value:       22px / Bold / JetBrains Mono
Badge:           10px / SemiBold / JetBrains Mono
```

### Spacing
```
Page Padding:    24px 32px
Card Padding:    16px
Card Inner:      10px 12px
Gap (small):     4-8px
Gap (medium):    12-16px
Gap (large):     20-24px
Nav Height:      56px
Border Radius:   8-12px
Max Width:       1400px
```

### Effects
```
Card Blur:       backdrop-filter: blur(12px)
Nav Blur:        backdrop-filter: blur(16px)
Glow Box:        box-shadow: 0 0 20px {color}15, 0 0 40px {color}08
Glow Text:       text-shadow: 0 0 20px {color}40, 0 0 40px {color}20
Transition:      all 0.2s ease
```

---

## Page 2: Components

### 2.1 NavBar (Fixed, 56px)
```
┌──────────────────────────────────────────────────────────┐
│ SUPER network   ◆Dashboard ◈Members →Onboard ◉Network   │
│                 ⬡Stream ⚡Simulate $Earn ♦Perks          │
│                 ◎Learn ✦Knowledge ⚑Flags                 │
│                                    Teams 22  Members 1753│
└──────────────────────────────────────────────────────────┘

- Fixed top, z-index: 100
- Background: rgba(3,0,20,0.92) + blur(16px)
- Active link: text-primary + 2px mint bottom border
- Right side: stat badges (Teams/Members/Builders)
```

### 2.2 KPI Card
```
┌─────────────┐
│     22      │  ← 22px mono, colored
│   TEAMS     │  ← 10px mono, uppercase, muted
└─────────────┘

Variants: Teams(mint), Members(mint), Builders(purple),
          Projects(cyan), Events(gold)
With glow box matching color
```

### 2.3 Card (Base)
```
┌──────────────────────────┐
│  Content area            │
│                          │
│                          │
└──────────────────────────┘

- bg: rgba(255,255,255,0.02)
- border: 1px solid rgba(255,255,255,0.08)
- border-radius: 12px
- padding: 16px
- backdrop-filter: blur(12px)
```

### 2.4 Badge
```
┌─────────┐
│ active  │  Variants by color:
└─────────┘  active=#14F195, growing=#ffd740,
             new=#448aff, beginner=#14F195,
             intermediate=#ffd740, advanced=#ff5252

- padding: 2px 8px
- font: 10px mono semibold
- border-radius: 4px
- bg: {color}18, border: {color}33
```

### 2.5 Button Primary
```
┌─────────────────┐
│  Action Label   │
└─────────────────┘

- bg: {accent}15
- border: 1px solid #14F195
- color: #14F195
- padding: 8px 16px
- font: 12px mono semibold
- border-radius: 8px
```

### 2.6 Button Secondary
```
┌─────────────────┐
│  Action Label   │
└─────────────────┘

- bg: transparent
- border: 1px solid rgba(255,255,255,0.08)
- color: #64748b
- Same padding/radius as primary
```

### 2.7 Input Field
```
┌──────────────────────────┐
│ Placeholder text...      │
└──────────────────────────┘

- bg: rgba(255,255,255,0.03)
- border: 1px solid rgba(255,255,255,0.08)
- color: #94a3b8
- font: 12px mono
- border-radius: 8px
- padding: 8px 12px
```

### 2.8 Section Header
```
SECTION TITLE
─────────────
- font: 10px mono semibold
- text-transform: uppercase
- letter-spacing: 0.12em
- color: #64748b
```

### 2.9 Detail Panel (Right Sidebar)
```
┌──────────────────────┐
│ $ SECTION TITLE    ✕ │
│                      │
│ Title                │
│ Description text     │
│                      │
│ ┌────┐  ┌────┐      │
│ │ $K │  │ USD│      │
│ └────┘  └────┘      │
│                      │
│ Category: [badge]    │
│ Deadline: 2026-04-30 │
│                      │
│ [Apply Button]       │
└──────────────────────┘

- Sticky, top: 80px
- Card style + glow
- Width: 400px
```

---

## Page 3: Page Layouts

### 3.1 Dashboard
```
┌─────────────────────────────────────────────┐
│ ◆ Dashboard                                 │
├─────┬─────┬─────┬─────┬─────┬──────────────┤
│Teams│Memb │Build│Proj │Event│              │
│ 22  │1753 │ 339 │  8  │ 15  │              │
├─────┴─────┴─────┴─────┴─────┤              │
│                              │              │
│  Top 10 Teams               │  Upcoming    │
│  ┌────────────────────┐     │  Events      │
│  │ #1 India    190    │     │  ┌──────────┐│
│  │ #2 Germany  140    │     │  │ Hacker   ││
│  │ #3 Nigeria  120    │     │  │ House    ││
│  │ ...                │     │  │ Mar 22   ││
│  └────────────────────┘     │  └──────────┘│
│                              │              │
│  Skill Distribution         │              │
│  ████████████ Rust           │              │
│  ██████████ TypeScript       │              │
│  ████████ React              │              │
└──────────────────────────────┴──────────────┘
```

### 3.2 Members
```
┌──────────────────────────────────────────────┐
│ ◈ Members                                    │
│ [Directory] [Projects] [Skills] [Industry]   │
├──────────────────────────────┬───────────────┤
│ Search: [____________]       │               │
│ Team: [All ▼] Skill: [▼]    │  Detail Panel │
│ Industry: [▼] Verified: [▼] │  ┌──────────┐│
│                              │  │ Alex #IN ││
│ ┌──────┐ ┌──────┐ ┌──────┐ │  │ Smart    ││
│ │Alex  │ │Priya │ │Chen  │ │  │ Contract ││
│ │#IN   │ │#IN   │ │#IN   │ │  │ Engineer ││
│ │Smart │ │Full  │ │Proto │ │  │          ││
│ │Contr │ │Stack │ │col   │ │  │ Skills:  ││
│ │Rep:92│ │Rep:85│ │Rep:78│ │  │ [Rust]   ││
│ └──────┘ └──────┘ └──────┘ │  │ [Anchor] ││
│ ┌──────┐ ┌──────┐ ┌──────┐ │  │          ││
│ │...   │ │...   │ │...   │ │  │ Agents:  ││
│ └──────┘ └──────┘ └──────┘ │  │ 3 active ││
└──────────────────────────────┴──┴──────────┘┘
```

### 3.3 Onboarding
```
┌──────────────────────────────────────────────┐
│ → Data Onboarding   Bio-Augmentation Portal  │
│                                              │
│ Step: ①──②──③──④──⑤──⑥                      │
│                                              │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│ │    +     │ │    ◈     │ │    ↻     │      │
│ │ Sign Up  │ │ Sign In  │ │  Batch   │      │
│ │          │ │          │ │  Import  │      │
│ │ Create   │ │ [______] │ │          │      │
│ │ profile  │ │ [Find]   │ │ Bulk     │      │
│ │ & join   │ │          │ │ feed     │      │
│ └──────────┘ └──────────┘ └──────────┘      │
│                                              │
│ (After selecting Sign Up)                    │
│                                              │
│ ┌── Profile Form ──────────────────────┐     │
│ │ Name: [__________]  Handle: [@____]  │     │
│ │ Role: [Smart Contract Engineer] ...  │     │
│ │ Industry: [DeFi & Finance] ...       │     │
│ │ Bio: [________________________]      │     │
│ │ Education: [__________]              │     │
│ │ Experience: [5] years                │     │
│ │                                      │     │
│ │ [← Back]  [Continue →]              │     │
│ └──────────────────────────────────────┘     │
│                                              │
│ (Review Step)                                │
│ ┌── Graph Mutations ──────────────────┐      │
│ │ + ADD_NODE → Builder "Alex"         │      │
│ │ + ADD_EDGE → MEMBER_OF → India      │      │
│ │ + ADD_EDGE → HAS_SKILL → Rust      │      │
│ │ + ADD_EDGE → HAS_SKILL → Anchor    │      │
│ │                                     │      │
│ │ [◆ Deploy to Graph]                │      │
│ └─────────────────────────────────────┘      │
└──────────────────────────────────────────────┘
```

### 3.4 Network
```
┌──────────────────────────────────────────────┐
│ ┌─Sidebar──┐                         ┌─Detail┐│
│ │Search:   │                         │Node: │ │
│ │[_______] │    ◆         ◉          │Team  │ │
│ │          │       ◆──────◉          │India │ │
│ │☑ Teams   │   ◆───┤  ◉──◎          │      │ │
│ │☑ Builders│      ▲│                 │190   │ │
│ │☑ Projects│   ★───┘  ◎             │membrs│ │
│ │☑ Events  │                         │      │ │
│ │☑ Skills  │    Three.js 3D Canvas   │Edges:│ │
│ │☑ Grants  │                         │→ 45  │ │
│ │☑ Bounties│                         │← 12  │ │
│ │          │                         │      │ │
│ │123 nodes │                         │      │ │
│ └──────────┘                         └──────┘ │
└──────────────────────────────────────────────┘
```

### 3.5 Earn (Grants/Bounties)
```
┌──────────────────────────────────────────────┐
│ $ Earn   Grants & Bounties                   │
│                                              │
│ ┌─────┐ ┌──────┐ ┌─────┐ ┌──────┐          │
│ │  14 │ │$257K │ │  8  │ │$27K  │          │
│ │GRANT│ │FUND  │ │BOUN │ │POOL  │          │
│ └─────┘ └──────┘ └─────┘ └──────┘          │
│                                              │
│ [$ Grants (15)] [⬡ Bounties (10)]           │
│                                              │
│ Search: [________]                           │
│ [all] [meetup] [dev] [defi] [community]     │
│                                   ┌─Detail──┐│
│ ┌────────────────────────┐       │$ Grant  ││
│ │ Touching Grass — Nigeria│ active│ Detail  ││
│ │ Microgrants up to $500 │       │         ││
│ │ $22,000         USDG   │       │$22,000  ││
│ │ ◆ Superteam Nigeria    │       │USDG     ││
│ └────────────────────────┘       │         ││
│ ┌────────────────────────┐       │Deadline ││
│ │ Superteam Grant S5     │ active│2026-06  ││
│ │ Equity-free grants     │       │         ││
│ │ $50,000         USDC   │       │Apply →  ││
│ └────────────────────────┘       └─────────┘│
└──────────────────────────────────────────────┘
```

### 3.6 Perks
```
┌──────────────────────────────────────────────┐
│ ♦ Member Perks   30+ perks                   │
│                                              │
│ [♦ All Perks] [→ Member Journey]             │
│                                              │
│ Search: [________]  [All Tiers] [builder]    │
│                                              │
│ ┌─Categories─┐ ┌── INFRASTRUCTURE ──────────┐│
│ │♦ All Perks │ │ ┌──────────┐ ┌──────────┐ ││
│ │🎓 Onboard  │ │ │⚡Helius  │ │⚡Ironfrg │ ││
│ │📚 Learning │ │ │ 30% off  │ │ 2mo free │ ││
│ │🔧 Tech Stk │ │ │ Helius   │ │ Ironfrge │ ││
│ │⚡ Infra    │ │ └──────────┘ └──────────┘ ││
│ │🛡 Security │ │                            ││
│ │💳 Finance  │ │── SECURITY ────────────────││
│ │📊 Analytic │ │ ┌──────────┐ ┌──────────┐ ││
│ │📈 Growth   │ │ │🛡Hacken  │ │🛡Cantina │ ││
│ │🎯 Career   │ │ │ 10% off  │ │ 15% off  │ ││
│ │⚖ Legal    │ │ └──────────┘ └──────────┘ ││
│ │🤝 Network  │ │                            ││
│ └────────────┘ └────────────────────────────┘│
│                                              │
│ (Member Journey View)                        │
│ ①Join → ②Learn → ③Stack → ④Earn → ⑤Network │
│  ○────────○────────○────────○────────○───→   │
└──────────────────────────────────────────────┘
```

### 3.7 Learning Center
```
┌──────────────────────────────────────────────┐
│ ◎ Learning Center   Bio-Augmentation Academy │
│                                              │
│ ┌────┐ ┌────┐ ┌────┐ ┌────┐                │
│ │  8 │ │ 49 │ │50+ │ │  8 │                │
│ │TRCK│ │MODS│ │HRS │ │CERT│                │
│ └────┘ └────┘ └────┘ └────┘                │
│                                              │
│ [◎ Tracks] [→ Learning Paths] [◻ Resources] │
│ [all] [beginner] [intermediate] [advanced]   │
│                                   ┌─Detail──┐│
│ ┌──────────────┐ ┌──────────────┐│⚓ Anchor ││
│ │◆ Solana 101  │ │⚙ Rust for   ││Framework ││
│ │ beginner     │ │  Solana      ││          ││
│ │ 2 weeks      │ │ beginner     ││Level:    ││
│ │ 6 modules    │ │ 4 weeks      ││intermedi.││
│ │[Solana Basic]│ │ 6 modules    ││3 weeks   ││
│ │🏆 Cert      │ │[Rust] 🏆     ││7 modules ││
│ └──────────────┘ └──────────────┘│          ││
│ ┌──────────────┐ ┌──────────────┐│Curriculum││
│ │⚓ Anchor     │ │💎 DeFi on   ││▶ Arch    ││
│ │ Framework    │ │  Solana      ││◻ Constr. ││
│ │ intermediate │ │ advanced     ││⚙ CRUD   ││
│ │ 3 weeks      │ │ 4 weeks      ││⚙ CPI    ││
│ │[Anchor]      │ │[DeFi]        ││▲ Voting  ││
│ └──────────────┘ └──────────────┘│          ││
│                                   │🏆 Anchor││
│                                   │  Expert ││
│                                   │[Start→] ││
│                                   └─────────┘│
└──────────────────────────────────────────────┘
```

---

## Page 4: Component States

### Card States
- Default: border #border
- Hover: border #borderLight, slight bg shift
- Selected: border {entityColor}, glow box
- Active: border accent, glow accent

### Button States
- Default: as specified
- Hover: brighten color, add glow
- Active/Pressed: darken slightly
- Disabled: opacity 0.4

### Badge Variants
- Status: active(green), growing(yellow), new(blue), inactive(gray)
- Difficulty: beginner(green), intermediate(yellow), advanced(red)
- Tier: all(mint), builder(purple), project(orange)
- Skill: purple background

### Tab States
- Inactive: dim text, no border
- Active: primary text, colored background, mint accent
- Hover: slight bg shift

---

## Page 5: Responsive Breakpoints

```
Desktop (default):  max-width 1400px, grid layouts
Tablet (future):    max-width 768px, stack to 1 column
Mobile (future):    max-width 480px, hamburger nav
```

Current implementation is desktop-only. Mobile responsive is on the roadmap.

---

## Page 6: Interaction Patterns

### Navigation
- Click nav item → route change, active state
- NavBar always visible (fixed top)

### Card Click → Detail Panel
- Click card → panel slides in from right (or appears sticky)
- Click ✕ or click another card → panel updates/closes

### Multi-step Form (Onboarding)
- Step indicator shows progress (1-6)
- Back/Continue buttons
- Validation before proceeding
- Review step shows mutations

### Filter + Search Pattern
- Type in search → immediate filter (debounced)
- Click category button → toggle filter
- Multiple filters combine with AND logic
- Clear via backspace or reset button

### 3D Graph (Network)
- Drag → rotate camera
- Scroll → zoom
- Click node → select + show detail
- Hover node → highlight connected edges
- Auto-rotate when idle (stops on interaction)
