# Karma Compass

**AI-Powered Member Intelligence Platform**

A premium executive dashboard built for Karma Group — a luxury hospitality and vacation ownership company. Designed with the aesthetic of Apple, Four Seasons, Notion, and the Stripe Dashboard.

## Overview

Karma Compass is a single-page executive intelligence dashboard that surfaces member analytics, booking trends, occupancy metrics, and AI-driven recommendations across Karma Group's global resort portfolio.

### Features

- **Requires Attention** — Priority signal layer surfacing critical, watch, and opportunity items first
- **Executive AI Briefing** — Scannable headline, bullet insights, and recommended next step
- **Interactive Filters** — Resort, Membership Tier, and Date Range with active filter chips and URL persistence
- **KPI Cards with Context** — Delta vs prior period, targets, and directional indicators
- **Data Trust Bar** — Last synced timestamp, source systems, and manual refresh
- **AI Insights Workflow** — Approve and assign actions with confidence scores and revenue impact
- **Product Navigation Shell** — Portfolio, Members, Campaigns, Reports architecture
- **Four Chart Types** — Including occupancy target line annotation
- **Member Activity Timeline** — Visual timeline with avatars and tier badges
- **Property Performance Cards** — Click any property to filter the entire dashboard

## Getting Started

No build step required. Open directly in any modern browser.

### Option 1 — Open locally

```bash
start index.html        # Windows
open index.html         # macOS
xdg-open index.html     # Linux
```

### Option 2 — Local server (recommended for CDN assets)

```bash
python -m http.server 8080
# Then visit http://localhost:8080
```

## File Structure

```
karma-compass/
├── index.html      # Page structure and layout
├── style.css       # Premium glassmorphism theme
├── script.js       # Dashboard logic, charts, animations
├── data.js         # Mock hospitality data and filter helpers
└── README.md       # This file
```

## Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Semantic page structure |
| CSS3 | Glassmorphism, animations, responsive grid |
| Vanilla JavaScript | Filters, counters, DOM updates |
| Chart.js 4.x | Line, doughnut, and bar charts |
| Google Fonts (Poppins) | Typography |

No React. No Bootstrap. No build tools.

## Design System

| Token | Value |
|-------|-------|
| Background | `#050505` (Pure Black) |
| Accent | `#D4AF37` (Luxury Gold) |
| Cards | Glassmorphism with 20px blur |
| Font | Poppins (300–700) |

## Filter Behavior

Changing any filter updates the executive summary, KPIs, charts, AI insights, and timeline. Property cards are clickable to set the Resort filter.

---

**Designed by Richards Edwin** — *Digital Innovation Prototype*
