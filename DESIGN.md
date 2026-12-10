# Sky Work Construction — Design System (`DESIGN.md`)

> Single source of truth for typography, colors, surfaces, and UI rules across the Sky Work Construction web application (`Bhubaneswar, Odisha`).

---

## 1. Typography

- **Headings (`--font-display`)**: `Playfair Display`, Georgia, serif  
  - H1: `clamp(2.25rem, 1.65rem + 2.5vw, 3.5rem)` (`36px` mobile -> `56px` desktop), line-height `1.1`
  - H2: `clamp(1.75rem, 1.35rem + 1.5vw, 2.5rem)` (`28px` mobile -> `40px` desktop), line-height `1.18`
  - H3: `clamp(1.375rem, 1.15rem + 0.85vw, 1.75rem)` (`22px` mobile -> `28px` desktop), line-height `1.25`
- **Body & UI (`--font-body`)**: `DM Sans`, system sans-serif  
  - Body: `clamp(1rem, 0.96rem + 0.15vw, 1.0625rem)` (`16px` mobile -> `17px` desktop), line-height `1.6`
  - Eyebrow: `13px`, uppercase, `letter-spacing: 0.12em`, semibold
  - Note: `Inter` is completely replaced by `DM Sans`.

---

## 2. Color System

| Token | Hex | Usage |
| :--- | :--- | :--- |
| **Main Canvas** (`--color-sand` / `bg-sand`) | `#FAF9F6` | Main page canvas background |
| **Supporting Surface** (`--color-sand-alt` / `bg-sand-alt`) | `#F2EFE9` | Alternating section backgrounds and subtle inset fills |
| **Card Surface** (`--color-surface`) | `#FFFFFF` | Elevated cards and form containers |
| **Primary Text** (`--color-ink` / `text-ink`) | `#14171A` | Primary body text and headings on light surfaces |
| **Muted Text** (`--color-muted`) | `#5B6470` | Captions, metadata, and secondary labels |
| **Border / Hairline** (`--color-line`) | `#E3DFD7` | 1px dividers and card borders |
| **Primary Accent** (`--color-accent` / `accent` / `gold`) | `#D95D39` | **Strictly for primary buttons and key highlights** |
| **Accent Hover** (`--color-accent-hover`) | `#BF4C2B` | Hover state for primary buttons (`#FFFFFF` label text) |
| **Structural Dark Navy** (`--color-navy` / `bg-navy`) | `#0F2A43` | Header bar, footer, and high-contrast editorial bands |
| **Status — Success / Error** | `#2E7D4F` / `#C0392B` | WhatsApp action, validation, and form confirmations |

---

## 3. Surfaces, Spacing & Layout

- **Grid & Container**: 12-column responsive layout using unified `.container-arch` (`90%` width on desktop `>=1024px` up to `1760px` keeping minimal `5%` left and `5%` right outer margins, with `clamp(14px, 3vw, 28px)` mobile/tablet horizontal gutter) across header, hero, body sections, and footer.
- **Section Spacing**: `clamp(48px, 5vw, 80px)` vertical section padding (`8px` base spacing scale).
- **Radius & Elevation**: `8px`–`12px` card radius, `999px` pill buttons, single soft elevation shadow (`0 8px 24px rgba(15, 42, 67, 0.08)`).

---

## 4. Strict Visual Rules

1. **No Purple/Blue Default Gradients**: Avoid decorative gradient fills or multi-color text gradients anywhere in components or buttons.
2. **No Glowing Background Blobs**: Do not render radial blur spheres, ambient glow blobs, or neon drop shadows.
3. **No Glassmorphism on UI Containers**: Remove `backdrop-blur` translucent glassmorphism from cards, modals, badges, and sticky headers in favor of crisp solid/opaque surfaces (`bg-white`, `bg-navy`, `bg-sand`).
4. **Hero & Photo Scrims Preserved**: Directional dark image overlays (`scrims`) may be retained strictly over full-bleed architectural photography to maintain readable text contrast.
5. **Accent Discipline**: Reserve `#D95D39` strictly for primary conversion buttons (`Book Site Visit`, `Confirm Site Visit`, `Enquire Now`, `About Us`), eyebrow rules, active slide indicators, and essential highlights.
