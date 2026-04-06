# Design System Strategy: The Editorial Sanctuary

## 1. Overview & Creative North Star: "The Editorial Sanctuary"
This design system is built upon the concept of **The Editorial Sanctuary**. It rejects the cluttered, "functional-only" nature of standard booking platforms in favor of a high-fashion, boutique magazine aesthetic. 

The goal is to evoke the feeling of stepping into a physical luxury salon: quiet, expansive, and meticulously curated. We achieve this by prioritizing "white space as a luxury good," utilizing intentional asymmetry where imagery breaks the grid, and replacing harsh structural lines with soft tonal transitions. This system isn't just a UI; it is a digital extension of the premium service experience.

## 2. Colors: Tonal Depth & The Gold Standard
The palette is rooted in a sophisticated interpretation of gold and earth tones, moving away from "yellow-gold" toward a deeper, more refined bronze and tan spectrum.

### The Palette (Material Design Convention)
*   **Primary (#7c571d):** Used for high-authority actions and deep brand reinforcement.
*   **Primary Container (#c89b5a):** The signature "Krishna Gold." Use this for hero buttons and key highlights.
*   **Surface Tiers:** 
    *   `surface` (#f9f9f9): The canvas. 
    *   `surface_container_lowest` (#ffffff): Floating cards.
    *   `surface_container_low` (#f3f3f3): Subtle section differentiation.
*   **On-Surface (#1a1c1c):** Our "soft black" for maximum readability without the harshness of pure hex #000.

### The "No-Line" Rule
Explicitly prohibit the use of 1px solid borders to define sections. Boundaries must be organic. Separate a service description from a gallery using a background shift from `surface` to `surface_container_low`. If content feels "lost," increase the padding rather than adding a line.

### Glass & Gradient Rule
To achieve a "signature" feel, floating elements (like the navigation bar or booking pop-overs) must use **Glassmorphism**. Apply `surface_container_lowest` at 80% opacity with a `20px` backdrop-blur. For primary CTA backgrounds, apply a subtle linear gradient (45°) from `primary` to `primary_container` to give the gold a metallic, three-dimensional soul.

## 3. Typography: The Dialogue of Styles
We pair a timeless Serif with a modernist Sans-Serif to create a "Heritage-meets-Modern" tension.

*   **Display & Headlines (Noto Serif):** This is the brand's voice. Use `display-lg` (3.5rem) for hero statements with tight letter-spacing (-0.02em). It conveys authority and elegance.
*   **Titles & Body (Manrope):** This is the brand's function. Manrope’s geometric clarity ensures that service prices and descriptions are legible. Use `title-lg` (1.375rem) for service names.
*   **The Hierarchy Strategy:** Always lead with a Noto Serif headline. Follow it with Manrope body text to ground the design. Use wide line-heights (1.6+) for body text to maintain the "spacious" feel requested.

## 4. Elevation & Depth: Tonal Layering
Traditional shadows are often too "heavy" for a minimal salon brand. This system utilizes **Tonal Layering**.

*   **The Layering Principle:** Depth is achieved by stacking containers. For example, a "Special Offer" card should be `surface_container_lowest` (pure white) sitting on a `surface_container_low` (very light gray) section. The contrast is felt, not seen.
*   **Ambient Shadows:** If a floating element (like a modal) requires a shadow, use a "Cloud Shadow": 
    *   `box-shadow: 0 20px 40px rgba(26, 28, 28, 0.05);` 
    *   The shadow color is a 5% opacity tint of `on_surface`, never a neutral gray.
*   **The "Ghost Border":** If accessibility requires a border (e.g., in high-contrast modes), use the `outline_variant` token at 15% opacity. It should be a suggestion of a boundary, not a cage.

## 5. Components: Refined Interaction

### Buttons (The Signature Pill)
*   **Primary:** Full-rounded (`9999px`), `px-8 py-4` (increased for luxury feel). Background: `primary_container`. Text: `on_primary`. 
*   **Secondary:** Full-rounded. Border: 1.5px `primary_container`. Text: `primary`. No background fill.
*   **Interaction:** On hover, the primary button should shift to `primary` (the darker gold) with a subtle lift.

### Cards & Services
*   **The Grid:** Use a 12-column grid, but encourage "Editorial Breaking." An image might span 7 columns while the text spans 4, leaving a 1-column gap of "silence."
*   **No Dividers:** Lists of services must not use horizontal lines. Use the `spacing-xl` (3rem) scale to separate items. The eye will follow the alignment of the text.

### Input Fields
*   **Minimalist Luxury:** Use the "Underline" style rather than a boxed input. Use `outline_variant` for the line. Upon focus, the line should animate to `primary` with a 2px thickness. Labels use `label-md` in Manrope.

### Image Containers
*   **The Signature Crop:** All imagery should use `rounded-xl` (3rem) or `none` (sharp). Never mix them. Use high-aspect-ratio portraits (3:4) to mimic fashion magazines.

## 6. Do's and Don'ts

### Do:
*   **Do** allow images to overlap section backgrounds to create a layered, three-dimensional effect.
*   **Do** use `display-lg` typography for single-word statements (e.g., "Glow," "Relax").
*   **Do** prioritize mobile-first stacking where the Serif headline always takes center stage.
*   **Do** use ample padding. If a section feels "busy," double the padding.

### Don't:
*   **Don't** use 100% black text. Always use `on_surface` (#1a1c1c).
*   **Don't** use standard "drop shadows" or heavy borders.
*   **Don't** use generic icon libraries. If icons are needed, use thin-stroke (1pt) minimalist glyphs that match the `primary` color.
*   **Don't** fill the screen. If 30% of the desktop layout is empty space, the design is succeeding.