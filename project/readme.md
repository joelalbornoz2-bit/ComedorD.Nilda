# Doña Nilda — Design System

> **Doña Nilda** is a family **comedor salteño** (weekend restaurant) at Virgen de la Peña, Salta, Argentina. Rustic, artisanal, home-style regional cooking — chancho a la olla, sopa de maní, empanadas, tamales, parrilla and pizzas — served Saturdays and Sundays, 12–17 hs. Tagline: *"Entre cerros y quebradas, el mejor sabor te espera."*

This design system powers two products:
- **App de Comandas** (primary) — an internal mobile app for waiters (mozos) to take and send digital orders.
- **Sitio web** — a public marketing landing for the comedor.

## Sources
No codebase or Figma was provided. The system was built from the brand's own raster material supplied by the owner:
- `assets/logo-dona-nilda.png` — primary hand-painted wordmark (+ tagline "Entre cerros y quebradas…").
- `assets/logo-badge.png` — circular "Doña Nilda · Comedor" stamp (cropped from a promo).
- Promotional flyers (chancho a la olla, burger/pizza, menu, patio) → cropped into `assets/dish-*.jpg`, `assets/photo-patio.jpg`, `assets/hero-chancho.jpg`.

Brand facts drawn from the flyers: menu items, hours (Sáb. y dom. 12–17 hs), location (Virgen de la Peña), voice ("Disfrutá lo bueno", "Riquísimo", "No te lo pierdas", "Sabores de nuestra tierra"), and palette.

---

## Content fundamentals — how Doña Nilda speaks

- **Language:** Río de la Plata / Salta Spanish. **Voseo** ("Disfrutá", "Vení", "Pedí", "Elegí") — never tuteo, never neutral corporate Spanish.
- **Tone:** warm, close, like a host inviting you in. Market-stall enthusiasm in marketing ("¡Riquísimo!", "No te lo pierdas"), calm and direct in the app ("Enviar a cocina", "Cobrar mesa").
- **Person:** addresses the diner directly ("tu mesa", "vení con la familia"). In the app, speaks to the mozo plainly.
- **Dish names** stay in their local form: *chancho a la olla, sopa de maní, milanga, lomito, picante de pollo, sábalo frito, humita en chala*. Don't translate or "elevate" them.
- **Casing:** sentence case for body and headlines. **Uppercase only** for tiny eyebrows/labels with wide tracking (RIQUÍSIMO, NO TE LO PIERDAS, LA CARTA) — never for paragraphs.
- **Punctuation:** Spanish opening marks always (¿ ¡). Exclamations used sparingly and genuinely.
- **Emoji:** not used in product UI chrome. A couple of decorative pictographs (🕒 📍 💬) appear in the marketing site for at-a-glance info, echoing the pin icon on the flyers. Keep this to a minimum; never in the comanda app's working surfaces.
- **Vibe words:** casero, de la olla, en familia, de campo, de la zona, fin de semana.

Examples — *Sabores de nuestra tierra* · *Un lugar para disfrutar en familia y amigos* · *Chancho a la olla — no te lo pierdas* · *Comida de campo, mesa de familia*.

---

## Visual foundations

**Palette.** Sampled from the hand-painted brand. Warm, earthy, market-stall.
- **Brown** `#8A4A24` (*horno / madera*) — primary; the wordmark colour, primary buttons, headings.
- **Amber** `#EE9F1E` (*sol / brasa*) — secondary; the brush underline, "agregar/confirmar" actions, focus ring. Always paired with **dark ink text**, never white.
- **Red** `#C9342B` (*ají / picante*) — accent; tagline, scripted flourishes, destructive actions, totals.
- **Olive** `#3E4A2B` (*monte / hierba*) — deep block colour for full-bleed bands (mirrors the flyers' green blocks) and "listo/pagado" state hints.
- **Cream** `#F8F1E5` / `#FDFAF3` (*papel*) — app/page ground. Neutrals are **warm** (sand, stone, warm ink) — never pure grey, never pure black (`--ink-900` #241A12).

**Type.** Warm humanist sans throughout.
- **Fredoka** (display) — headings, hero, prices, table numbers, totals. Rounded, friendly, slightly chunky.
- **Nunito** (body/UI) — running text, labels, buttons, tables.
- **Caveat** (accent, handwritten brush) — pull-quotes and menu flourishes only; echoes the logo lettering. Use sparingly; never for controls or long copy.
- All three are **Google Fonts substitutions** — the wordmark itself is bespoke hand-lettering (supplied as a raster). See Caveats.

**Backgrounds & texture.** Cream ground; full-bleed **olive** and **brown** bands for rhythm (as on the flyers). Real **food photography**, warm/appetizing, in rounded cards with a white border (a "served plate" feel). No gradients-as-decoration, no synthetic illustration. Where a dish has no photo, a warm scripted-name tile stands in — never a fake image.

**Corners.** Soft, not fully pill: controls/inputs 12px, cards 16px, sheets 22px. Pill (999px) reserved for chips, badges and segmented tabs.

**Shadows.** Warm, brown-tinted (`rgba(43,25,15,…)`), soft and low. `sm` for cards, `md` on hover/raised, `lg` for sheets/hero. Focus = 3px amber ring (`--shadow-focus`).

**Borders.** 1px sand (`--border` #E6D8C2) on cards; 2px (`--border-strong`) on inputs and secondary buttons. Free tables in the app use a **dashed** border to read as empty.

**Motion.** Friendly and quick. Buttons & steppers **bounce-scale** on press (`--ease-bounce`, scale 0.96). Hovers: subtle `brightness(0.94)` and a 2px card lift. Durations 120–320ms. No long decorative loops.

**States.** Hover = slightly darker (brightness) for solid buttons / lift for cards. Press = scale-down bounce. Focus = amber ring. Disabled = 50% opacity, no shadow.

**Transparency / blur.** Used only for the sticky web nav (translucent cream + blur). Surfaces are otherwise solid.

**Layout.** Generous, 4px-based spacing. Web content maxes at ~1080px. App tap targets ≥ 44px (`--tap-target`) — non-negotiable for the comanda flow.

---

## Iconography

- **Approach:** minimal. The brand has **no custom icon set**; the flyers use a single map-pin pictograph and otherwise rely on type, colour and photography.
- **Product UI:** prefer a single consistent line set — recommended **[Lucide](https://lucide.dev)** via CDN (2px stroke, rounded — matches the warm geometry) for any real app chrome (back, search, plus, check). The current kits use lightweight glyphs (‹, ＋, ✓, ▾) and a couple of emoji as stand-ins; swap these for Lucide when wiring production. *(Substitution flagged — see Caveats.)*
- **Emoji:** decorative only, marketing only (🕒 📍 💬), kept minimal. Never in the comanda working surfaces.
- **Logos:** `assets/logo-dona-nilda.png` (primary wordmark) and `assets/logo-badge.png` (circular stamp — use for avatars, app launcher, footer).

---

## Index / manifest

**Root**
- `styles.css` — global entry (consumers link this); `@import`s only.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css` (radii/shadows/motion/z), `fonts.css` (webfont `@import`).
- `readme.md` (this file), `SKILL.md`.

**Foundations** — `guidelines/cards/*.html` (Design System tab: Colors, Type, Spacing, Brand).

**Components** — `window.DoANildaDesignSystem_50153b.<Name>`
- `components/core/` — `Button`, `Badge` (comanda statuses), `Tag`, `Card`, `Avatar`
- `components/forms/` — `Input`, `Select`, `QtyStepper`
- `components/navigation/` — `Tabs`
- Each has `.jsx` + `.d.ts` + `.prompt.md`; each directory has a `*.card.html`.

**UI kits**
- `ui_kits/comanda/` — internal waiter ordering app (primary). See its README.
- `ui_kits/web/` — marketing landing. See its README.

**Assets** — `assets/` logos + cropped brand photography.

---

## Caveats
- **Fonts are substitutions.** Fredoka / Nunito / Caveat are the nearest Google Fonts to the brand's feel; the wordmark is bespoke hand-lettering kept as a raster. Send the original brand font files if they exist and I'll self-host them.
- **No production sources.** No codebase or Figma — the comanda app is a designed concept and the website is a marketing concept. Data and the reservations phone are fictional placeholders.
- **Icons.** App UI uses placeholder glyphs/emoji; recommended set is Lucide. Confirm and I'll wire it in.
- **Photography** is cropped from supplied promo flyers (compression artefacts in places). Higher-res dish photos would sharpen the kits noticeably.
