# Design Guidelines: Developer Portfolio Website

## Design Approach
**Reference-Based Approach** inspired by modern developer portfolios (Linear, Vercel, GitHub profiles) with emphasis on clean minimalism and content focus. The design prioritizes showcasing work effectively while maintaining professional simplicity.

## Core Design Elements

### A. Color Palette
**Dark Mode Primary (Default)**
- Background: 220 15% 8% (deep navy-charcoal)
- Surface: 220 15% 12% (elevated cards)
- Primary Text: 0 0% 98% (near-white)
- Secondary Text: 220 10% 65% (muted gray)
- Accent: 210 100% 58% (vibrant blue for CTAs and links)
- Border: 220 15% 20% (subtle dividers)

**Light Mode**
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Primary Text: 220 15% 12%
- Secondary Text: 220 10% 45%
- Accent: 210 90% 48%
- Border: 220 10% 90%

### B. Typography
**Font Stack:** Inter (primary) via Google Fonts CDN, system-ui fallback
- Headings: 600-700 weight, tight tracking (-0.02em on large sizes)
- Body: 400-500 weight, comfortable line-height (1.6-1.7)
- Name/Hero Title: 700 weight, 3.5rem (desktop) / 2.25rem (mobile)
- Section Headings: 600 weight, 2rem (desktop) / 1.5rem (mobile)
- Project Titles: 600 weight, 1.25rem
- Body Text: 400 weight, 1rem

### C. Layout System
**Spacing Primitives:** Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32
- Section padding: py-20 (desktop), py-12 (mobile)
- Card padding: p-6 to p-8
- Gap between elements: gap-4, gap-6, gap-8
- Max content width: max-w-6xl for sections, max-w-prose for text blocks

### D. Component Library

**Navigation**
- Fixed top navigation with blur backdrop (backdrop-blur-md)
- Logo/Name on left, nav links on right
- Links: About, Projects, Contact (smooth scroll anchors)
- Minimal, clean design with subtle hover underline effect

**Hero Section (Above Fold)**
- Full-width section with centered content
- Large name/title with gradient text effect on accent words
- 2-3 line tagline describing role and expertise
- Primary CTA button ("View Projects") with accent color
- Subtle animated gradient background or mesh pattern
- NO large hero image - keep it typography-focused and clean

**About Section**
- Two-column layout (desktop): Left - professional headshot (rounded, medium size ~300px), Right - bio text
- Single column (mobile): Photo above, text below
- Bio: 2-3 paragraphs about background, expertise, approach
- Skills/Technologies section below: Pill-style tags (rounded-full, subtle background)
- Social links row: GitHub, LinkedIn, Email (icon + text or icon-only)

**Projects Showcase**
- Grid layout: 2 columns (desktop), 1 column (mobile/tablet)
- Project cards with:
  - Thumbnail/screenshot (aspect-ratio 16:9, rounded corners)
  - Project title (bold, accent color on hover)
  - Brief description (2-3 lines)
  - Tech stack tags (small pills)
  - "Visit Site" link with external icon
  - Hover: Subtle lift effect (translate-y), shadow increase
- Cards have dark surface background with border

**Contact/Footer Section**
- Centered content with heading "Let's Connect"
- Email address (large, clickable)
- Social links repeated (larger icons)
- Optional: Simple contact form (Name, Email, Message, Submit)
- Footer bottom: Copyright, minimal links

### E. Visual Enhancements
**Interactions (Minimal)**
- Smooth scroll behavior for anchor links
- Hover states: Subtle color transitions, lift effects on cards
- Link underlines: Animated width on hover
- Button hover: Slight brightness increase, no complex animations

**Borders & Shadows**
- Cards: border border-white/10 (dark mode), subtle shadow
- Buttons: No border for primary, border for outline variant
- Inputs: border focus:ring-2 with accent color

**Spacing & Rhythm**
- Generous whitespace between sections (space-y-24 to space-y-32)
- Consistent card spacing (gap-8 in grids)
- Breathable padding within components

## Images

**Professional Headshot**
- Location: About section, left column (desktop) or top (mobile)
- Size: ~300px diameter, circular or rounded-lg
- Style: Professional photo on neutral background
- Treatment: Subtle shadow, border optional

**Project Thumbnails**
- Location: Each project card in showcase grid
- Dimensions: 16:9 aspect ratio, full card width
- Content: Screenshot of website homepage or key feature
- Treatment: Rounded corners (rounded-lg), subtle border, hover brightness increase

**NO large hero image** - The hero section is typography and gradient-focused for simplicity and fast load times.

## Accessibility & Performance
- Maintain 4.5:1 contrast ratio minimum
- Focus indicators visible on all interactive elements
- Alt text for all images
- Semantic HTML structure
- Lazy loading for project thumbnails
- CDN-hosted fonts and icons (Heroicons for UI elements)

This design balances professional polish with the requested simplicity - clean, focused on content, visually appealing without being overwhelming.