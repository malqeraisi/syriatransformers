# SYRIA TRANSFORMERS
## Website Design System & UI Specification
**Version:** 1.0  
**Purpose:** Single source of truth for Cursor when implementing and refining the Syria Transformers website.

---

## 1. Project principles

### Primary reference
- Reference website: https://www.qheroes.co
- Before implementation, inspect the live reference and document its actual page structure, navigation, section order, content hierarchy, and interaction patterns.
- **The reference website determines the structure. This document determines the Syria Transformers visual system.**
- Preserve the reference's information architecture and customer journey. Do not invent a different business model or remove meaningful sections.
- Where the reference site's exact styling conflicts with this design system, preserve its recognizable layout and apply the tokens below consistently.

### Brand direction
A premium live-entertainment brand combining:
- Futuristic, mechanical, cinematic visual language.
- Authentic Syrian identity and Damascene architectural references.
- Clear, family-friendly commercial communication.
- Strong visual impact without looking like a fan page, gaming interface, or tourism portal.

### Core brand attributes
**Powerful · Cinematic · Professional · Welcoming · Syrian**

### Tagline
**Heroes Come to Life.**

---

## 2. Logo and brand assets

### Logo placeholder
Until the owner supplies the final logo:
- Use a neutral placeholder reading `SYRIA TRANSFORMERS LOGO`.
- Keep the placeholder in the same location and approximate aspect ratio as the logo in the reference website.
- Do not create, redraw, approximate, or AI-generate a robot-head logo.
- Do not use the Qatar Transformers or Q-Heroes logo as the final Syria Transformers logo.
- Implement the logo as a replaceable asset through one central component, e.g. `BrandLogo`.
- Use an SVG or transparent PNG when the final artwork is supplied.

### Flag
Use the current Syrian flag design specified by the owner: horizontal green, white, and black stripes with three red stars centered on the white stripe.
- Use the flag only as a small supporting brand detail.
- Never use the flag as a large page background.
- Do not recolor the flag or alter the number, shape, or placement of its stars.

### Asset folders
Recommended structure:
```text
public/
  brand/
    logo-placeholder.svg
    syria-flag.svg
  images/
    damascus/
    characters/
    services/
    events/
```

All supplied character photographs must be treated as the source of truth for those physical costumes. Do not replace them with unrelated movie renders or generated lookalikes.

---

## 3. Color system

Use CSS variables/design tokens. Do not introduce one-off colors without a clear reason.

### Core palette

| Token | Hex | Use |
|---|---:|---|
| `--color-bg` | `#090C10` | Main page background |
| `--color-bg-elevated` | `#111820` | Elevated sections and panels |
| `--color-surface` | `#171F28` | Cards, menus, form surfaces |
| `--color-surface-soft` | `#202A35` | Hover surfaces and subtle contrast |
| `--color-text` | `#F4F6F8` | Primary text on dark backgrounds |
| `--color-text-muted` | `#AAB4BF` | Secondary text |
| `--color-text-subtle` | `#7E8995` | Captions and metadata |
| `--color-border` | `#303B47` | Dividers, outlines, card borders |
| `--color-silver` | `#C5CDD5` | Metallic highlights and secondary UI |
| `--color-silver-bright` | `#E5E9ED` | High-emphasis metallic detail |
| `--color-red` | `#B72D35` | Primary brand accent / key CTA |
| `--color-red-hover` | `#D13A43` | Hover state |
| `--color-green` | `#247A4B` | Restrained Syrian identity accent |
| `--color-sand` | `#C5A77B` | Damascene stone / heritage accent |
| `--color-white` | `#FFFFFF` | Text on red buttons and high-contrast details |

### Color usage rules
- Approximately 75% dark neutrals, 15% imagery/silver, 10% accent colors.
- Red is the main interactive accent. Green and sand are supporting accents.
- Do not use bright green and red together as large blocks; this can make the site look like a flag-themed portal.
- Do not use gradients as a substitute for good photography.
- Use metallic silver for borders, small highlights, icon strokes, and selected headings—not for long paragraphs.
- Ensure WCAG-friendly text contrast. Never use muted grey for essential small text.

### Optional gradient tokens
Use sparingly:
```css
--gradient-hero: linear-gradient(
  90deg,
  rgba(5, 8, 12, 0.92) 0%,
  rgba(5, 8, 12, 0.66) 48%,
  rgba(5, 8, 12, 0.16) 100%
);

--gradient-section: linear-gradient(
  180deg,
  rgba(9, 12, 16, 0) 0%,
  rgba(9, 12, 16, 0.92) 100%
);
```

---

## 4. Typography

### Font families
Use fonts that support Arabic and Latin cleanly.

**Arabic primary:** `Tajawal`  
**Latin display / short headings:** `Rajdhani`  
**Latin body and UI:** `Inter`

Load from a reliable local asset or a font provider. Include sensible fallbacks:
```css
font-family: "Tajawal", "Arial", sans-serif;       /* Arabic */
font-family: "Rajdhani", "Inter", sans-serif;      /* Latin display */
font-family: "Inter", "Arial", sans-serif;         /* Latin UI/body */
```

Use `Tajawal` for Arabic headings and body copy. Use `Rajdhani` only for short Latin headings, numbers, and compact labels. Do not force Latin display fonts onto Arabic text.

### Type scale — desktop

| Style | Size | Weight | Line height | Typical use |
|---|---:|---:|---:|---|
| Display XL | 64 px | 700 | 1.05 | Homepage hero title |
| Display L | 56 px | 700 | 1.08 | Major campaign heading |
| H1 | 48 px | 700 | 1.15 | Page title |
| H2 | 36 px | 700 | 1.2 | Main section title |
| H3 | 28 px | 700 | 1.25 | Card/section heading |
| H4 | 22 px | 600 | 1.3 | Subsection heading |
| Lead | 20 px | 400–500 | 1.65 | Intro paragraph |
| Body L | 18 px | 400 | 1.7 | Main body |
| Body | 16 px | 400 | 1.7 | Default body |
| Body S | 14 px | 400 | 1.6 | Supporting copy |
| Label | 13 px | 600 | 1.4 | Form labels / tags |
| Caption | 12 px | 400 | 1.5 | Metadata only |

### Type scale — mobile

| Style | Size |
|---|---:|
| Display XL | 42 px |
| Display L | 38 px |
| H1 | 34 px |
| H2 | 29 px |
| H3 | 23 px |
| H4 | 19 px |
| Lead | 18 px |
| Body L | 17 px |
| Body | 16 px |
| Body S | 14 px |
| Label | 13 px |
| Caption | 12 px |

### Typography rules
- Body text should generally be 16–18 px; never make important paragraphs smaller than 14 px.
- Use sentence case for headings unless the actual reference site consistently uses another treatment.
- Keep paragraphs to a comfortable reading width (about 60–75 characters).
- Avoid long all-caps headings. Use uppercase only for short English labels or the brand wordmark.
- Arabic text must use correct RTL direction, punctuation, and spacing.
- Do not simulate bold text with letter spacing or excessive text shadows.

---

## 5. Layout, grid, and spacing

### Main containers
- Maximum content width: `1200px`.
- Wide hero / full-bleed media: `1440px` or viewport width.
- Desktop side padding: `64px`.
- Tablet side padding: `32px`.
- Mobile side padding: `20px`.
- Text measure: `680px` maximum for long descriptions.

### Spacing scale
Use multiples of 4 px.

| Token | Value |
|---|---:|
| `space-1` | 4 px |
| `space-2` | 8 px |
| `space-3` | 12 px |
| `space-4` | 16 px |
| `space-5` | 20 px |
| `space-6` | 24 px |
| `space-8` | 32 px |
| `space-10` | 40 px |
| `space-12` | 48 px |
| `space-16` | 64 px |
| `space-20` | 80 px |
| `space-24` | 96 px |
| `space-30` | 120 px |

### Section spacing
- Desktop section padding: `88px 0`.
- Tablet section padding: `68px 0`.
- Mobile section padding: `52px 0`.
- Compact sections may use 64px desktop / 40px mobile.
- Keep consistent vertical rhythm across every page.

### Grid
- Desktop: 12-column grid.
- Tablet: 8-column grid.
- Mobile: 4-column grid.
- Standard card gap: 24px desktop, 16px mobile.
- Use consistent card heights within the same row where practical.

---

## 6. Responsive breakpoints

Use these breakpoints consistently:
```css
--bp-mobile: 480px;
--bp-tablet: 768px;
--bp-desktop: 1024px;
--bp-wide: 1280px;
```

Behavior:
- Below 768px: collapse desktop navigation into a mobile menu; stack multi-column sections; maintain readable hero text.
- 768–1023px: use tablet layouts and reduce section padding.
- 1024–1279px: standard desktop layout with narrower gutters.
- 1280px and above: use the full content width, capped at 1200px for normal content.
- No horizontal scrolling at any breakpoint.
- Test Arabic RTL and English LTR independently at mobile, tablet, and desktop sizes.

---

## 7. Header and navigation

Follow the reference website's navigation structure and item order.

Visual behavior:
- Desktop header height target: 84px.
- Mobile header height target: 72px.
- Keep the logo placeholder in the reference logo position.
- Navigation text: 15–16px, weight 600.
- Use clear active, hover, and focus states.
- Keep the language switcher visible and easy to use.
- Use a red primary CTA only if the reference includes a prominent booking/contact action.
- Header may become sticky only if the reference behavior supports it; if sticky, use a subtle dark translucent surface and a thin bottom border.
- Mobile menu must be keyboard accessible and close after navigation.

---

## 8. Buttons and links

### Primary button
- Height: 50px desktop, 48px mobile.
- Horizontal padding: 24px.
- Background: `--color-red`.
- Text: white, 15–16px, weight 700.
- Border radius: 6px.
- Hover: `--color-red-hover`, slight brightness increase.
- Focus: visible 2px outline with offset.
- Active: slight downward press, no dramatic scaling.

### Secondary button
- Transparent or dark surface.
- 1px border: `--color-silver`.
- Text: `--color-text`.
- Same height and radius as primary.

### Text link
- 15–16px, weight 600.
- Use underline on hover or a clear color change.
- Do not make ordinary text look like a button.

All buttons and links must perform their stated action. No decorative non-functional CTAs.

---

## 9. Cards, panels, and borders

### Standard card
- Background: `--color-surface`.
- Border: 1px solid `--color-border`.
- Radius: 10px.
- Padding: 24px desktop / 18px mobile.
- Image ratio: 4:3 or 3:4 depending on the subject.
- Hover: subtle border brightening and small elevation; avoid large zoom effects.

### Image card
- Use high-quality photography.
- Use a consistent aspect ratio within each gallery.
- Add a dark overlay only when text sits on top of the image.
- Keep text contrast high and avoid placing copy over visually busy areas.

### Dividers
- 1px solid `--color-border`.
- Use generous spacing around dividers.
- Avoid decorative lines on every component.

---

## 10. Photography and art direction

### Damascus imagery
Use real, correctly identified photographs of:
- Umayyad Mosque.
- Old Damascus streets.
- Al-Hamidiyah Souq.
- Azem Palace.
- Damascus Citadel.
- Bab Touma.
- Straight Street.
- Mount Qasioun.
- Damascene Sword Monument / Umayyad Square, where relevant.

Do not label generic Middle Eastern architecture as a Damascus landmark. Do not use a photograph of another city as Damascus.

### Image treatment
- Cinematic, high contrast, realistic color grading.
- Preserve recognizable architectural details.
- Prefer dusk, night, golden-hour, or naturally dramatic lighting where appropriate.
- Do not apply a heavy red/green tint to every photograph.
- Use dark overlays for legibility, not to hide poor image quality.

### Character photography
- The owner's four supplied costume photographs are the authoritative references for the actual characters.
- Preserve each costume's real design, colors, proportions, and distinctive details.
- Do not substitute unrelated movie renders or AI-generated alternatives.
- Do not distort the costumes or imply they are full-size CGI robots if they are human-operated suits.
- Use licensed/authorized assets for any third-party characters, names, and marks used commercially.

### Image ratios
| Use | Ratio |
|---|---|
| Homepage hero | 16:9 or full viewport |
| Service cards | 4:3 |
| Character cards | 3:4 |
| Gallery tiles | 4:3 |
| Wide promotional banner | 21:9 |
| Mobile hero | 4:5 or 3:4 crop |

---

## 11. Hero section

Follow the reference site's hero composition and content hierarchy.

If the reference supports a full-width hero:
- Desktop minimum height: 680px; target 78–90vh.
- Mobile minimum height: 600px.
- Use one strong image/video focal point.
- Keep important character/landmark details away from text.
- Add a directional dark overlay for readability.
- Hero title: Display XL desktop / 42px mobile.
- Supporting text: 18–20px desktop / 16–17px mobile.
- Use no more than two primary actions.
- Avoid auto-playing audio.
- If using video, provide a poster image and reduced-motion fallback.

Suggested content:
**Syria Transformers**  
**Heroes Come to Life.**

Use this copy only where it fits the reference website's actual hero structure.

---

## 12. Forms and booking inquiries

Keep form structure aligned with the reference website. If a booking form exists, preserve its role and adapt fields to the Syrian business.

Suggested fields only where appropriate:
- Full name.
- Phone / WhatsApp.
- Email.
- Event city / location.
- Event date.
- Event type.
- Requested character(s).
- Message.

Field styling:
- Minimum height: 48px.
- Input padding: 12px 14px.
- Background: `--color-bg-elevated`.
- Border: 1px solid `--color-border`.
- Radius: 6px.
- Label: 14px, weight 600.
- Focus border: `--color-silver`.
- Error text: clear, readable, and associated with the field.
- Provide success and error states.
- Do not claim a booking is confirmed when the form only submits an inquiry.
- Do not invent phone numbers, addresses, email addresses, or social profiles. Use clearly marked configuration placeholders.

---

## 13. Arabic and English behavior

- Arabic is the default language.
- Arabic pages use `dir="rtl"` and correct RTL layout behavior.
- English pages use `dir="ltr"`.
- Do not simply right-align English or left-align Arabic; implement true direction-aware layouts.
- Use logical CSS properties (`margin-inline`, `padding-inline`, `inset-inline`) rather than hard-coded left/right where possible.
- Mirror directional icons only when their meaning is directional.
- Do not mirror logos, character images, flags, or photographs.
- Ensure the language switcher preserves the equivalent page when possible.
- All visible content must be translated professionally; no mixed-language placeholder copy in production.

---

## 14. Motion and interaction

Use restrained, premium motion:
- Transition duration: 180–280ms for UI controls.
- Section reveal: 400–700ms, subtle opacity/translate.
- Image hover: very slight scale (maximum 1.03).
- Avoid constant floating, spinning, flashing, or excessive parallax.
- Avoid scroll hijacking.
- Respect `prefers-reduced-motion`.
- Ensure animation does not delay access to navigation or content.

Suggested easing:
```css
--ease-standard: cubic-bezier(0.2, 0.7, 0.2, 1);
--duration-fast: 180ms;
--duration-normal: 260ms;
--duration-slow: 600ms;
```

---

## 15. Icons

- Use one consistent icon library (Lucide or the project's existing icon system).
- Default icon size: 20px.
- Small inline icon: 16px.
- Large feature icon: 28–32px.
- Stroke width: approximately 1.8–2px.
- Do not mix emoji, outline icons, and unrelated filled icon styles in the same interface.
- Use icons only where they improve recognition or usability.

---

## 16. Footer

Preserve the reference website's footer information architecture and layout.

Adapt content to Syria Transformers:
- Brand logo placeholder.
- Short company description.
- Navigation links.
- Services links, if present in the reference.
- Contact placeholders.
- Social links only when supplied.
- Copyright line.
- Syrian identity detail used subtly.

Do not invent company registration details, addresses, or contact information.

---

## 17. Accessibility and quality

Minimum requirements:
- Semantic HTML.
- Keyboard-accessible navigation and forms.
- Visible focus indicators.
- Descriptive image alt text.
- Proper heading order.
- Sufficient color contrast.
- Form labels and useful validation.
- No text embedded in images for essential content.
- Avoid layout shift from images and fonts.
- Optimize image sizes and use modern formats where supported.
- Lazy-load below-the-fold images.
- Keep hero/LCP image appropriately prioritized.

---

## 18. CSS token starter

Implement these tokens centrally (adapt only when the framework requires a different syntax):

```css
:root {
  color-scheme: dark;

  --color-bg: #090C10;
  --color-bg-elevated: #111820;
  --color-surface: #171F28;
  --color-surface-soft: #202A35;

  --color-text: #F4F6F8;
  --color-text-muted: #AAB4BF;
  --color-text-subtle: #7E8995;

  --color-border: #303B47;
  --color-silver: #C5CDD5;
  --color-silver-bright: #E5E9ED;

  --color-red: #B72D35;
  --color-red-hover: #D13A43;
  --color-green: #247A4B;
  --color-sand: #C5A77B;
  --color-white: #FFFFFF;

  --font-ar: "Tajawal", Arial, sans-serif;
  --font-latin-display: "Rajdhani", "Inter", sans-serif;
  --font-latin-body: "Inter", Arial, sans-serif;

  --container-width: 1200px;
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;

  --shadow-card: 0 12px 32px rgba(0, 0, 0, 0.24);

  --ease-standard: cubic-bezier(0.2, 0.7, 0.2, 1);
  --duration-fast: 180ms;
  --duration-normal: 260ms;
  --duration-slow: 600ms;
}
```

---

## 19. Cursor implementation workflow

Cursor must follow this sequence:

### Phase A — Audit
1. Inspect the existing repository and identify the framework.
2. Open and inspect https://www.qheroes.co.
3. Record every accessible page, navigation item, section, and reusable pattern.
4. Compare the reference structure with the current project.
5. Report missing information before inventing it.

### Phase B — Design foundation
1. Add the centralized color, typography, spacing, radius, and breakpoint tokens.
2. Add the replaceable logo placeholder component.
3. Set up Arabic/English direction and font loading.
4. Create reusable buttons, cards, section headings, containers, and form controls.
5. Confirm the same tokens are used across all pages.

### Phase C — Build
1. Reproduce the reference site's page structure and section order.
2. Adapt text and imagery to Syria Transformers.
3. Use authentic Syrian/Damascus photographs.
4. Integrate the owner's supplied character photographs without redesigning the costumes.
5. Implement all responsive and language behavior.

### Phase D — QA
1. Compare every page against the reference structure.
2. Test at 1440px, 1280px, 1024px, 768px, 390px, and 360px widths.
3. Test Arabic RTL and English LTR on all page types.
4. Check buttons, forms, links, menus, and language switching.
5. Fix inconsistent spacing, typography, image ratios, and colors.
6. Verify no Qatar/Q-Heroes branding or Qatar-specific content remains, except where explicitly required as internal reference.
7. Provide a short completion report listing pages implemented, placeholders remaining, and anything blocked.

### Final instruction
Do not make arbitrary styling decisions page by page. Every page must use this shared design system. If a new component is needed, define its reusable style and tokens before using it elsewhere.
