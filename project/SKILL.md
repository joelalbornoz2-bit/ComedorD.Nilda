---
name: dona-nilda-design
description: Use this skill to generate well-branded interfaces and assets for Doña Nilda (a family comedor salteño in Salta, Argentina), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components (comanda app + marketing site) for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Quick orientation:
- **Tokens / CSS:** link `styles.css` — it `@import`s `tokens/` (colors, typography, spacing, fonts). Warm palette: brown `#8A4A24`, amber `#EE9F1E`, red `#C9342B`, olive `#3E4A2B` on cream. Fonts: Fredoka (display), Nunito (body), Caveat (handwritten accent) — Google Fonts substitutions.
- **Components:** bundled at `_ds_bundle.js` under `window.DoANildaDesignSystem_50153b` — `Button, Badge, Tag, Card, Avatar, Input, Select, QtyStepper, Tabs`. See each `components/**/*.prompt.md` for usage.
- **UI kits:** `ui_kits/comanda/` (internal waiter ordering app — the primary product) and `ui_kits/web/` (marketing landing).
- **Assets:** `assets/` — wordmark, circular badge, cropped food photography.
- **Voice:** Argentine voseo, warm and homely ("Disfrutá lo bueno", "Sabores de nuestra tierra"). Keep dish names local. Minimal emoji.
