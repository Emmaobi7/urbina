# Urbina Enterprises Inc. / The art of a well-kept space

Phase 2 · Proposed art direction · [Foundation and source register](FOUNDATION.md)

The title is a working concept. The [live website](https://urbina.ca/) remains authoritative for company statements. All architecture, dimensions, copy treatments and movement below are proposals. The building represents the work Urbina does across different spaces. It makes no claim about the appearance of Urbina’s premises.

![Proposed architectural section showing four service destinations and the blue central stair](design/courtyard.svg)

[Open the scalable section study](design/courtyard.svg) · The drawing establishes massing and sight lines. Final lighting, textures, logo placement and product photography require separate proofs.

## 01 / A building you can read

Begin with a question a visitor can answer at a glance. Do they need someone to care for a space, or are they looking for the tools to do it themselves? The upper floor pairs home and workplace. The ground floor pairs equipment and supplies. The open stair lets visitors see the relationship between the two.

Build an 18 m wide, 6 m deep cutaway with two 4 m storeys. Two 7 m wings flank a 4 m open court. A blue stair rises toward the viewer to a bridge between the upper rooms. Repeat the same window spacing, pale slab edges and slender blue rail on both levels. Open the front and roof for the miniature view. Keep a narrow roof return to cast a real shadow. In close views, hide only geometry that would obstruct the lens.

**A recurring detail** connects the shots. A window casts a long rectangle of daylight across the rug. In the office the same shape reflects on the floor. Downstairs it frames the equipment plinth and ends on the display shelves. The viewer sees what has been cared for before reading the service name.

## 02 / Shot list and camera

Phase 2 revises the entrance in the foundation. Start wide enough to see the whole building, then approach it. Reserve the earlier glass-threshold view for the commercial close-up. This keeps the four choices visible from the beginning.

Coordinates in metres, origin at the front centre of the ground floor. +X points right, +Y up and +Z toward the visitor. In the drawing subtract 9 m from the left-based X measurements. Use a perspective camera, vertical field of view in degrees, level horizon and zero roll. These are starting poses for a 16:9 framing test.

| Beat | Eye → look target | FOV | Composition and business purpose |
|---|---|---|---|
| Entrance | (8,11,25) → (0,4,−3) | 34° | Show both floors against a warm white sweep. Place the render in the right-hand region using an off-axis projection. Visitors can call or jump to any room. |
| Approach | (3,8,17) → (0,4,−2) | 36° | Straighten toward the stair. Bring in four numbered HTML links at the slab edges. Hold the whole model in frame. |
| 01 Residential | (−3,6.3,6) → (−5.5,5.2,−3) | 32° | Frame oak, linen, the rug edge and a tall window. Leave a little blue rail at right. Pair recurring schedules with move, seasonal and specialist cleaning links. Offer an in-home estimate. |
| 02 Commercial & floor care | (3.6,5.4,6.8) → (5.5,4.9,−3.5) | 31° | Lower the sight line so the floor fills the lower third. Repeat desk bays behind glass. Separate routine janitorial work from hardwood recoating, strip and wax, and burnishing. Offer a quote. |
| Landing | (0,5.5,14) → (0,3.6,−2) | 36° | Pull back to the blue stair before descending diagonally. Both ground-floor choices reappear. No extra reading stop. |
| 03 Equipment rentals | (−3.8,2.4,7) → (−5.4,1.3,−3) | 33° | A low stone plinth and delivery counter frame a verified equipment photo. Describe inclusions, delivery and pickup beside the scheduler link. |
| 04 Janitorial supplies | (3.9,2.1,6.6) → (5.5,1.5,−3.6) | 32° | Bring horizontal shelves square to the frame. Use actual category imagery for cleaning supplies, gloves, garbage bags and paper products. Link each to the shop. |
| Trust and contact | Hold the last pose | — | Align the white shelf edge with the rule above the trust statement. Let normal page flow carry the scene away. Show contact details without animation. |

For lateral changes, arc outward through (0,7,11) upstairs and (0,3,11) downstairs. Keep the lens in front of the façade. Interpolate position and target along separate smooth curves keyed to the same progress. Limit pan by turning toward the next room only after the stair enters frame. Fit the whole building to the available render rectangle at the first two poses, increasing camera distance when its projected bounds exceed 92% of the region.

## 03 / Light and surfaces

Use one broad daylight source from camera left, 35° above the horizon, slightly behind the building. Begin at 5400 K with a cooler sky fill two stops below the key. Bake indirect light and soft contact shadows under stairs, furniture and shelf lips. Lock exposure across shots. Keep detail in white walls and the underside of slabs. Use a neutral tone curve and compare colour swatches after display conversion.

| Surface | Starting PBR values | Visual check |
|---|---|---|
| Chalk plaster and pale limestone | Roughness .80 / .62, metalness 0 | Fine pores only in close views, readable sill shadows |
| Polished concrete | Roughness .28, metalness 0 | Window reflection breaks softly at joints. No mirror effect. |
| Clear partitions | IOR 1.5, roughness .08 | Thin edge highlights. Replace transmission with a baked highlight on tablet. |
| Brushed aluminium | Metalness 1, roughness .42 | Directional grain on counter trim, no chrome glare |
| Oak and linen | Roughness .52 / .88, metalness 0 | Warmth concentrated in the home. Repeat oak on supply shelves. |
| Painted stair and rail | Roughness .36, metalness 0 | #6E8FEF faces, #39529A stringers. Keep brand artwork outside scene lighting. |

Use baked reflections for distant glass and a local reflection probe for the floor. Allow the highlight to shift with viewpoint. No looping effects, floating particles or automatic orbit.

## 04 / First screen and editorial system

**Proposed hero copy**

> Spaces that feel cared for.
>
> Urbina Enterprises Inc. provides residential and commercial cleaning, floor care, equipment rentals and janitorial supplies.

**Request a quote** leads to Contact. **Explore services ↓** leads to the four links. Keep the real horizontal logo on white, uncropped, about 205 px wide on desktop. Keep all lettering in HTML. Break the headline after “that” on wide screens. Use Josefin Sans 600 at 76–88 px with 1.04 line height and slight negative tracking. Set the description in Lato 400 at 19/30 px, maximum 38 characters per line.

Use #39529A on white for the headline and white on #39529A for the primary action. Reserve #6E8FEF for the rail, active rule and large details. Set body text in #202632. Alternate #FFFFFF and #EEEEEE behind content. Pair each 14 px numbered label with a written service name. No text depends on a changing photographic background.

- **Header** — Sticky white band with logo, Services disclosure, Rentals, Shop and Contact. Keep search, account and cart in a compact utility group. Show the quote action in the header once the hero action leaves view. The disclosure includes all four direct links and their subservices.
- **Service index** — Four equal, borderless links, each with a 3:2 room crop, number, name, one sentence and underlined action. Align the top rules like the slab edges. The whole link has one focus target. Use these same links beside the poster if 3D fails.
- **Service detail** — Begin with a matching photographic crop. Follow with a 60-character reading column and a narrow action column for the estimate, quote, booking or shop link. Keep live prices and availability in the transaction system.
- **Close** — Set “Licensed, Bonded, Insured & Trained Staff” on white with generous space. Place the [published contact details](https://urbina.ca/contact/) in a three-column footer for contact, hours and coverage. Use a white logo band above the deep blue footer. Show phone and email as selectable links. Retain the exact wording in the foundation register.

## 05 / Three compositions

| Viewport study | First frame | Journey |
|---|---|---|
| Desktop, 1440 × 900 | 80 px header, 64 px margins, 12 columns. Copy occupies five columns, model seven. Align CTA baseline with the ground slab. | Sticky scene left, four naturally scrolling chapters right. Leave the model on the right until the overview fills the page, then establish the split. |
| Tablet, 834 × 1112 | 68 px header, 36 px margins. Headline and actions above a centred wide building. | Two-by-two service links. Use one overview and four shallow push-ins, baked glass and fewer props. Compact menu. |
| Mobile, 390 × 844 | 60 px header with 144 px logo, Call and Menu. 20 px gutters, 44/48 px display and 17/26 px copy. Put both actions above a dedicated 5:4 frontal crop. | Keep both wings in view by reducing perspective. Use a static poster and four large text links followed by individual 4:3 room crops. Stack footer groups and expose the phone first. |

At 320 px or enlarged type, stack actions and allow headings to wrap freely. Let content determine height. No fixed screen crop may hide a link.

## 06 / Motion and interaction contract

- Native scroll controls the camera. Each chapter has at least one viewport of reading space on desktop. Move during the first 35% and hold the remaining 65%. Reverse along the same path. Never intercept wheel or touch input.
- Hover or focus changes the matching rule and room illumination over 160 ms. Keep a visible outline and underline. Focus alone never moves the camera. Mark the current chapter in text and with aria-current.
- Direct links skip intervening shots. On chapter jumps, use a 180 ms fade to the destination pose. Ordinary page links navigate immediately. Restore scroll and focus on return. Escape closes the menu and returns focus to its trigger.
- With reduced motion, show stills with no fades or sticky travel. Use the same mode for data saving, WebGL loss or slow rendering. Hide decorative canvas content from assistive technology. Keep all routes usable before scripts load.
- Load the entrance poster first. Defer geometry, instance repeating bays, share texture atlases and stop rendering during holds. Test the foundation budgets of 250 KB for the poster and 3 MB for the initial optional scene. Drop real-time reflections first if frame time exceeds 33 ms consistently.

## 07 / Asset register

| Status | Assets and use |
|---|---|
| Existing, identified on [Urbina](https://urbina.ca/) | [Horizontal PNG](https://i0.wp.com/urbina.ca/wp-content/uploads/2020/09/cropped-Urbina-Logo-Full.png?fit=975%2C182&ssl=1), square site icon, brand colours, Josefin Sans and Lato references. Preserve the original mark. Obtain approved master files and font licensing records. |
| Existing, pending image review | Homepage service photography, [rental gallery](https://urbina.ca/rentals/) and [store photos](https://urbina.ca/shop/). Check rights, resolution, current product match and cropping before use. No photographed stock or machine is implied by the diagram. |
| Created for this phase | Vector cutaway and shot plan. Neutral blocks indicate shelf rhythm only. The empty plinth reserves space for verified imagery. |
| Proposed production assets | One modular Blender model, baked lighting, glTF exports, material atlas, desktop and mobile posters, four room stills and matching editorial crops. If equipment cannot be verified, keep the bay empty and lead with delivery information. |

## 08 / Design review

| Question | Review and remaining test |
|---|---|
| Recognizably Urbina and blue? | Original logo, published service mix and blue stair carry the identity. Compare a rendered proof with official artwork before approval. |
| One world with distinct services? | Continuous slabs and windows join four silhouettes. Test whether viewers can distinguish the rental bay from the shop once photos are placed. |
| Memorable? | The strongest moment is the office reflection resolving into the stair and revealing the two lower destinations. Judge it in a short camera study before funding final surface work. |
| Legible and accessible without 3D? | Opaque type areas and direct routes are specified. Verify keyboard navigation, contrast, zoom and script-free links in the eventual build. |
| Mobile and feasible? | A separate frontal still removes camera dependency. Validate the crop at 320 and 390 px, measure transfer size and profile a midrange phone. |

The concept is ready for visual prototyping. Photorealism, usability and performance remain untested. No production site or interactive scene was built in this phase.
