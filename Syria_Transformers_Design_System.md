# Layout and design system

Reusable visual system for a single-page robotic entertainment site in the same family as this one. Swap brand name, logo, copy, and gallery photos. Keep the structure, tokens, and component recipes below.

Stack: Next.js App Router, Tailwind CSS 3, `motion` (Framer Motion), Lucide icons, Inter.

## Page shell

Vertical stack, one page, anchor navigation. `body` is a column with `min-h-screen`. Main content is white; the footer is night black.

```
Navigation          fixed, z-50
main#main-content   flex-1, bg-white, text-night
  Hero              #home
  Gallery           #characters
  How it works      #how-it-works
  Booking form      #book
  CTA band
Footer              #contact
```

Skip link sits fixed at `top-4 left-4`, visually hidden until focus, then a white pill with a green border.

Content width is always `w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`. Sections do not share one wrapper; each section owns its own container so a full-bleed strip (gallery carousel, CTA band, footer) can escape the margin.

Section vertical rhythm:

| Section | Background | Padding |
| --- | --- | --- |
| Hero | `bg-white` | `min-h-screen`, `pt-16 sm:pt-20`, content `py-12 sm:py-16` |
| Gallery | `bg-gray-100` | `py-12 sm:py-16 md:py-24` |
| How it works | `bg-white` | `py-12 sm:py-16 md:py-24` |
| Booking | `bg-gray-100` | `py-12 sm:py-16 md:py-24 lg:py-32` |
| CTA | green gradient | `py-16 sm:py-24 md:py-32` |
| Footer | `bg-night` | `py-12 sm:py-14 md:py-16` |

Alternate light bands: white, gray-100, white, gray-100, then a full-bleed green close, then a black footer.

## Breakpoints

Tailwind defaults. Mobile first.

| Token | Width | Use |
| --- | --- | --- |
| default | < 640px | Stacked CTAs, smaller type, 3 hero frames |
| `sm` | 640px | Two-column CTAs, all 5 hero frames, nav brand on one line |
| `md` | 768px | Desktop nav, 3-column steps, larger frames |
| `lg` | 1024px | Wider gaps, 3-column footer |

Touch targets are at least 44px. Primary buttons use `min-h-[48px]`.

## Color

Syrian flag-inspired palette: green, white, black, and red (including the three red stars). Use green as the main interactive/brand color, red sparingly as a secondary highlight, white for clean surfaces and contrast, and black/night for cinematic depth. Do not add unrelated brand accent colors.

Use the Syrian flag palette as the brand identity: green, white, black, and red. Green is the primary accent and CTA color; red is the secondary accent inspired by the flag’s three red stars. Night is near-black for text on light surfaces and the footer fill. Surfaces are white and `gray-100`. Remove gold and silver from active branding; they may remain only as unused legacy tokens.

| Token | Hex | Tailwind | Role |
| --- | --- | --- | --- |
| Green | `#007A3D` | `green` / `--color-green` | Primary brand accent, borders, icons, links, scrollbar, selection, primary CTA |
| Red | `#CE1126` | `red-accent` / `--color-red` | Secondary accent, small highlights, flag-star details, hover accents |
| Green dark | `#005A2B` | `green-dark` | Deeper green for gradients and pressed/hover states |
| Night | `#1A1A1A` | `night` / `--color-night` | Body text, footer background |
| Sand | `#F7F4EF` (Tailwind) / `#F5E6D3` (CSS var) | `sand` | Warm neutral, rarely used |
| Gold | `#D4AF37` | `gold` | Reserved |
| Silver | `#C0C0C0` | `silver` | Reserved |
| Gray 100 | `#F5F5F5` | `bg-gray-100` | Alternate section bands |
| White | `#FFFFFF` | `bg-white` | Primary surface |

CSS variables live on `:root` in `app/globals.css`. Tailwind colors live in `tailwind.config.ts`. When both exist, components use Tailwind classes.

### Gradients

Primary button and the CTA band:

```
linear-gradient(135deg, #007A3D 0%, #000000 100%)
```

Button hover:

```
linear-gradient(135deg, #008F4C 0%, #111111 100%)
```

Headline accent (second line of the hero title), clipped to text:

```
linear-gradient(135deg, #CE1126 0%, #000000 100%)
```

Footer bottom rule:

```
bg-gradient-to-r from-green via-white to-red-accent
```

A 1px line, full width.

Selection is green with white text. Focus ring is `2px solid` green, offset 2px. Scrollbar track is night; thumb is green, 10px, radius 5px.

## Type

Font: Inter, loaded with `next/font/google`, `subsets: ["latin"]`. Fallback: `system-ui, sans-serif`.

Body line height: `1.6`. UI copy is `font-medium`. Headlines are `font-bold`. Brand wordmark is `uppercase` and `tracking-tight` in the nav, `uppercase` in the footer.

| Role | Classes |
| --- | --- |
| Hero title | `text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight` |
| Section title | `text-3xl sm:text-4xl md:text-5xl font-bold text-night` |
| CTA / booking title | `text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold` |
| Section subtitle | `text-base sm:text-lg md:text-xl text-gray-500 max-w-2xl mx-auto` |
| Hero subtitle | `text-base sm:text-lg md:text-xl lg:text-2xl text-night/80 max-w-3xl mx-auto leading-relaxed` |
| Body / card copy | `text-sm sm:text-base text-gray-500 leading-relaxed` |
| Badge label | `text-xs sm:text-sm font-medium` |
| Button | `text-base sm:text-lg font-medium` (CTA band uses `font-bold`) |
| Footer link | `text-sm text-gray-400` |
| Legal | `text-xs sm:text-sm text-gray-400` |

Headlines stay night on light backgrounds and white on the green CTA and the night footer. Muted copy is `text-gray-500` on light and `text-gray-400` on night.

## Shape, elevation, borders

Pills are the signature shape. Cards are softly rounded. Inputs match the cards.

| Element | Radius | Border | Shadow |
| --- | --- | --- | --- |
| Badge | `rounded-full` | `border` or `border-2 border-green` | `shadow-lg` or `shadow-glass` |
| Primary button | `rounded-full` | none | `shadow-lg shadow-green/50` |
| Secondary button | `rounded-full` | `border border-green/50` | `shadow-sm`, hover `shadow-lg` |
| Photo frame | square crop, `border-4 border-white` | white | `shadow-xl` |
| Step card | `rounded-xl sm:rounded-2xl` | `border-2 border-green` | hover `shadow-lg shadow-green/20` |
| Form card | `rounded-2xl sm:rounded-3xl` | `border-2 border-green/20` | `shadow-2xl` |
| Input | `rounded-xl` | `border-2 border-green/20` | ring `ring-green/20` on focus |
| Gallery tile | `rounded-xl sm:rounded-2xl` | `border-2 sm:border-4 border-white` | none |
| Footer social | `rounded-lg` | none | none |
| Mobile nav item | `rounded-lg` | none | none |

`shadow-glass` is `0 8px 32px 0 rgba(0, 122, 61, 0.1)`. `shadow-subtle` is `0 10px 30px rgba(0,0,0,0.12)`.

Glass surfaces: `bg-white/60 backdrop-blur-md border border-green/30` (hero badge) and `bg-white/50 backdrop-blur-sm` (secondary button). Scrolled nav: `bg-white/5 backdrop-blur-2xl border-b border-white/30`.

## Buttons

Primary, used in nav, hero, how-it-works, and the booking submit:

- Pill, white text, green gradient above
- Hover scale `1.05`, gradient shifts to the hover pair, shadow `shadow-green/50`
- Press scale `0.95`
- Optional white sheen: an `absolute inset-0 bg-white/20` that slides from `-100%` to `100%` on hover over `0.5s`
- Full width on mobile (`w-full`), `sm:w-auto`
- Horizontal padding `px-6 sm:px-8`, vertical `py-4`

Secondary:

- Pill, `text-night`, translucent white fill, green border at 50% opacity
- Hover: solid white, full green border

On the green CTA band, invert the primary: white fill, green text, `font-bold`, `shadow-2xl shadow-black/30`. WhatsApp is a green pill (`bg-green-500`, hover `bg-green-600`).

Disabled submit: `opacity-50`, no hover gradient.

## Badges

Inline pill, centered above a headline.

Light sections:

`inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-white border-2 border-green rounded-full shadow-lg`

Icon `w-3 h-3 sm:w-4 sm:h-4 text-green`. Label `text-xs sm:text-sm text-night font-medium`.

Hero badge is glass instead of a solid border: `bg-white/60 backdrop-blur-md border border-green/30 shadow-glass`.

On the green band: `bg-white/20 backdrop-blur-sm border border-white/30`, white icon and label.

## Section header

Centered block, `mb-8 sm:mb-12 md:mb-16`. Optional badge, then title, then subtitle. Fade and rise 20px over `0.6s` when the section enters view. Title and subtitle get `px-4` so they do not touch the screen edge.

## Navigation

Fixed `top-0 inset-x-0 z-50`. Height `h-16 sm:h-20`. Transparent at the top of the page. After 50px of scroll, switch to the glass bar. Transition `duration-300`.

Left: logo link. Mark is `w-16 h-16 sm:w-20 sm:h-20`, `object-contain`, hover scale `1.10`. Wordmark is hidden as a single line below `sm`; on small screens it breaks on the hyphen (`Q-` / `Heroes`) at `text-sm font-bold uppercase`.

Center-right, `md` and up: text links `text-night font-medium text-sm lg:text-base`, gap `gap-6 lg:gap-8`. Hover color green. Underline is a `h-0.5 bg-green` bar that grows from `w-0` to `w-full`. Then the primary “Book Now” pill.

Below `md`: a 44px icon button (`Menu` / `X`). The panel is white, `border-t border-green/20`, items `py-3 px-4 rounded-lg`, last item the primary pill. Close on outside click, Escape (return focus to the button), or link click. Scroll the target into view after 100ms so the panel can close first.

## Hero

`relative min-h-screen overflow-hidden bg-white`, centered content, top padding equal to the nav height.

Layers, back to front:

1. Atmosphere at `opacity-50` on mobile and full opacity from `sm`: star field, about 30 floating particles, geometric shapes. All `pointer-events-none` and behind content.
2. Robot line-art silhouettes in green at about 10% opacity, slow float and rotate. A larger silhouette on the right is desktop only (`hidden lg:block`, `opacity-5`).
3. Framed photos. White 4px frame, `shadow-xl`, `overflow-hidden`, `pointer-events-none`, `z-[1]`. Each frame is a fixed square with a slight rotation (`rotate` between about -14deg and 8deg). Image uses `fill` and `object-cover` inside an inner `relative w-full h-full` so the outer absolute box keeps its position. The last two frames are `hidden sm:block`.
4. Content column, `relative z-10`, centered: glass badge, logo (`w-72 h-72` up to `md:w-[30rem] md:h-[30rem]`, `object-contain drop-shadow-2xl`), two-line headline, subtitle, then a button row (`flex-col` until `sm`, then `flex-row`, `gap-3 sm:gap-4`).
5. Scroll cue, desktop only: a green chevron at `bottom-8`, bobbing 10px over 2s.

Headline motion: fade and rise, delays staggered about 0.2s apart (badge, logo, title, subtitle, buttons). Respect `prefers-reduced-motion`.

## Gallery

Header stays in the `max-w-7xl` container. The carousel is a sibling, `w-full overflow-hidden`, so it runs edge to edge. `mt-8 sm:mt-10` separates it from the title.

Tiles: `flex-shrink-0`, widths `280px / 350px / 400px`, heights `350px / 450px / 500px`, gap `gap-4 sm:gap-6`. Duplicate the list three times. Animate `x` from `0` to `-(count * cardStride)` on a linear infinite loop (~30s). Stride is about 300px on small screens and 420px from `sm`.

## How it works

Three steps in `grid-cols-1 md:grid-cols-3`, gap `gap-6 sm:gap-8 lg:gap-12`. Each card is white with a green border. Inside: a 80–96px circle, green icon, green number badge overlapping the top-right (`border-2 border-white`, white type). Hover lifts the circle slightly and rotates it 5deg; the card border shifts to `red-accent`.

Between cards, a faint arrow: vertical on mobile, horizontal from `md`. A primary pill sits under the grid.

## Booking

Centered badge and gradient headline (`from-green via-red-accent to-green`, `bg-clip-text text-transparent`). The form sits in a white card, max width follows the section (`max-w-5xl` is used by the CTA; the form card is inside the page container).

Fields are a 1-column grid, `md:grid-cols-2`, `gap-6`. Label `text-sm font-medium text-night mb-2`. Required mark is green. Icon is absolutely centered on the left at `left: 1rem`. Input padding `pl-12 pr-4 py-3 sm:py-4`. Error state swaps green for `red-500`. Submit is the primary pill, right-aligned on `md`.

Alternate contact chips under the form are white pills with a green or green border.

## CTA band

Full-bleed gradient `#007A3D` to `#000000`. White headline, white/90 body, max `max-w-5xl` centered. About 40 particles. On `md` and up, two outlined shapes rotate slowly (a rounded square and a diamond via `clip-path`). Dot grid at 10% white.

Buttons: inverted white primary, then a green WhatsApp pill. Below them, a row of glass tiles (`bg-white/10 border border-white/20 rounded-xl min-h-[56px]`) for phone, mail, and area.

## Footer

`bg-night text-white`. Two blurred green orbs at 5% opacity, one top-left and one bottom-right, `w-96 h-96 blur-3xl`.

Grid: 1 column, `sm:grid-cols-2`, `lg:grid-cols-3`. Column one is brand (logo 40–48px, uppercase name, gray-400 blurb, social row). Column two is quick links; a 4px green dot fades in on hover. Column three is contact: phone, mail, map pin. Icons `w-4 h-4 sm:w-5 sm:h-5`.

Social buttons are `w-10 h-10` (min 44px), `bg-white/10 rounded-lg`, hover tinted with the network color at 25% opacity.

Divider `border-t border-white/10`. Copyright left, “made in …” right, stacked until `md`. Close with the green–white–red hairline.

## Motion

Library: `motion`. Entrance is almost always opacity 0 to 1 plus 20–30px of `y`, duration `0.5–0.8s`, `ease` default. Lists stagger by `0.1–0.15s`. Viewport animations use `once: true`.

| Motion | Values |
| --- | --- |
| Hover grow | `scale: 1.05` |
| Press | `scale: 0.95` |
| Float | `y: [0, -10, 0]` or `-20px`, 6–7s, `easeInOut`, infinite |
| Scroll cue | `y: [0, 10, 0]`, 2s |
| Glow blob | `scale: [1, 1.2, 1]`, opacity `[0.5, 0.8, 0.5]`, 5s |
| Slow spin | 15–20s linear, infinite |
| Gallery | linear `x` loop, ~30s |

`BackgroundGlow` places `w-96 h-96` blurred circles. Pass Tailwind color names (`green`, `red-accent`) and positions such as `top-1/4 left-0`. Opacity on the layer is usually `opacity-5` in content sections and higher in the footer. Optional patterns: 50px green grid, or a drifting dot grid.

Turn off infinite motion when `useReducedMotion()` is true. Global CSS also sets `scroll-behavior: auto` under `prefers-reduced-motion`.

## Iconography

Lucide, outline, green on light surfaces and white on green or night. Common set: `Sparkles`, `Play`, `ChevronDown`, `Phone`, `Mail`, `MapPin`, `Calendar`, `CheckCircle`, `PartyPopper`, `Menu`, `X`, `Heart`, `User`, `Zap`. Social marks that Lucide does not cover (TikTok) are inline SVGs at `w-5 h-5`.

## Imagery

Logo: square asset, transparent background, `object-contain`. Never crop it.

Photos: event stills, `object-cover`, inside a framed square or a gallery tile. Frames sit behind the hero copy (`z-[1]` vs content `z-10`) and do not receive pointer events.

Decorative robot art is inline SVG, stroke about 2, green gradient `#007A3D` to `#CE1126`, fill opacity 0.2–0.5. Keep it under 10% opacity so it never competes with type.

## Accessibility

- One `h1` in the hero. Section titles are `h2`. Footer groups are `h3` / `h4`.
- Main has `id="main-content"` and can take focus after the skip link.
- Icon-only controls need `aria-label`. External links use `target="_blank"` and `rel="noopener noreferrer"`.
- Form fields use a real `label`, `aria-invalid`, and `aria-describedby` when there is an error.
- Focus visible is always the green ring. Do not remove outlines on buttons without replacing them.

## What to change for a sister site

Keep every token, radius, gradient, and section order. Replace only:

- Brand name and the hyphenation rule in the mobile wordmark
- Logo file (transparent PNG, same square treatment)
- Hero headline, subtitle, and badge line
- Gallery image list
- Contact constants: phone, WhatsApp, email, social URLs, service area
- Step copy and service list

Keep the Syrian flag palette consistent; green is primary and red is a restrained secondary accent. Do not switch headlines to a display serif. Do not square off the pills.
