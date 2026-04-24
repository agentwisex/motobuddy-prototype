# Moto Buddy — Design System

Source of truth for visual tokens. All values come from the Figma exports in `../Figma file/` and are reproduced as Tailwind v4 theme tokens in `app/globals.css`.

---

## Colors

All tokens are registered in `app/globals.css` under `@theme`. Use Tailwind classes like `bg-brand-yellow`, `text-ink`, `border-muted`.

### Brand

| Token | Hex | Usage |
|---|---|---|
| `brand-yellow` | `#F7D53B` | Primary brand, CTA fill, "Call Back" buttons, highlights, badges |
| `brand-yellow-dark` | `#C9A200` | Yellow avatar/badge circles, pressed state of brand-yellow |

### Neutral / Ink

| Token | Hex | Usage |
|---|---|---|
| `ink` | `#111111` | Primary text, dark button fill ("Upload Video", "Okay") |
| `surface` | `#FFFFFF` | Cards, sheets, inputs |
| `muted` | `#6B7280` | Secondary text, divider lines, placeholder |
| `bg-grey` | `#E5E7EB` | Default screen background (outside cards) |

### Feature-group backgrounds

| Token | Hex | Group |
|---|---|---|
| `bg-cream` | `#F5EDD8` | Experience Share canvas |
| `bg-mint` | `#D7EFE5` | Moto Recycle canvas |
| `bg-pink` | `#FFE4EA` | SOS canvas accent |

### Semantic

| Token | Hex | Usage |
|---|---|---|
| `success` | `#16A34A` | Success banners, "Save" button, verify states |
| `danger` | `#E11D3F` | Call 999, central SOS bottom-nav button, delete dialog |
| `info` | `#3B82F6` | People-in-need accent, links |
| `accent-orange` | `#F97316` | Profile header accents |

---

## Typography

Registered via `next/font/google` in `app/layout.tsx`.

| Token | Font | Fallback |
|---|---|---|
| `--font-sans` | **Inter** (Latin) | `ui-sans-serif, system-ui` |
| `--font-bangla` | **Noto Sans Bengali** (for ৳, Bangla copy) | `--font-sans` |

Use `font-sans` (default) everywhere. Switch to `font-bangla` explicitly for Taka symbols or Bangla strings.

### Type scale

| Role | Tailwind class | Approx size |
|---|---|---|
| Screen title (H1) | `text-2xl font-semibold` | 24px / 600 |
| Card title (H2) | `text-lg font-semibold` | 18px / 600 |
| Body | `text-base` | 16px / 400 |
| Small / meta | `text-sm text-muted` | 14px / 400 |
| Caption / tag | `text-xs uppercase tracking-wider` | 12px / 400 |

---

## Buttons

Pills everywhere. Height ~48px.

| Variant | Classes |
|---|---|
| **Primary (yellow)** | `bg-brand-yellow text-ink rounded-full py-3 px-6 font-semibold` |
| **Dark (black)** | `bg-ink text-white rounded-full py-3 px-6 font-semibold` |
| **Danger (red)** | `bg-danger text-white rounded-full py-3 px-6 font-semibold` |
| **Success (green)** | `bg-success text-white rounded-full py-3 px-6 font-semibold` |
| **Ghost / bordered** | `border border-ink/10 text-ink rounded-full py-3 px-6` |

---

## Spacing

Tailwind's default 4px base. Consistent rhythm across screens:

| Token | Value | Usage |
|---|---|---|
| `px-5` | 20px | Screen horizontal padding |
| `py-4` | 16px | Vertical rhythm inside cards |
| `gap-3` | 12px | Tight stacks (form fields) |
| `gap-4` | 16px | Card-to-card in a section |
| `gap-6` | 24px | Section-to-section |

---

## Border radius

| Token | Value | Usage |
|---|---|---|
| `rounded-xl` | 12px | Inputs, small chips |
| `rounded-2xl` | 16px | Cards, bottom sheets |
| `rounded-full` | 9999px | Buttons, pills, avatars, status chips |

---

## Shadow

One shadow, used sparingly — cards float lightly on the grey background.

```
shadow-[0_2px_8px_rgba(0,0,0,0.06)]
```

No heavy drop shadows. No glow.

---

## Icons

- **Library:** `lucide-react` (install when needed)
- **Style:** outline, stroke-weight 1.75
- **Sizes:** 20px inside buttons, 24px standalone
- **Color:** inherits `currentColor` — use `text-ink` or `text-muted`

---

## Phone frame

The prototype is a mobile-first web app. Every screen is designed at **390 × 844 logical pixels** (iPhone 14 Pro). On desktop, wrap content in a phone-shaped frame so reviewers see a device; on actual mobile, the frame collapses to full-width.

A shared `components/layout/PhoneFrame.tsx` component will handle this (added when we start building screens).

### Status bar

- Time (left): `9:41` static
- Signal / Wi-Fi / Battery (right): static icons
- Height: 44px
- Background: matches screen top

### Bottom nav

3 slots, center raised:
- **Home** (left) — `/dashboard`
- **SOS** (center, raised, red circle `bg-danger`) — `/sos`
- **Profile** (right) — `/profile`

---

## Localization

- Currency: Taka `৳` (use the Bengali symbol, not "Tk" or "BDT")
- Location strings: English ("Dhanmondi, Dhaka") for V1
- Time format: 12-hour with am/pm (matches Figma: "9:41")
- Distances: metric — meters under 1km, km above

---

## File references

Source screens used for token extraction (in `C:\Users\toshe\Downloads\MotoBuddy\Figma file\`):

- `00-OVERVIEW-MAP.png` — color palette block
- `Splash.png`, `Onboarding.png`, `Sign up.png`, `Sign in.png`, `Login.png`, `otp.png`, `Profile Set.png`, `Success.png` — Auth tokens
- `Dashboard-1.png`, `Side Menu.png` — dashboard chrome
- `SOS-1.png`, `SOS-2.png` — danger + success banner
- `Task-1.png` — list + weather card
- `People i eed.png` — list + yellow Call Back
- `Edit Profile.png` — dialog pattern, orange accent
- `Traffic laws.png` — utility grey group
- `Moto Recycle.png` — marketplace grid
- `Experience Share.png` — social feed
