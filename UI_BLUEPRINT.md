# Urbina Enterprises Inc. · Interface blueprint

Phase 3 / Design handoff · [Foundation](FOUNDATION.md) · [Art direction and camera poses](ART_DIRECTION.md) · [Spatial study](design/courtyard.svg)

[Urbina](https://urbina.ca/) governs business content. The foundation records exact statements and evidence gaps. This document defines proposed interface copy, layout and behaviour. The two entrance lines are creative proposals. Dimensions are CSS pixels at default text size. Heights are minimums unless identified as artwork dimensions.

## 01 / Page composition

The homepage gives two paths through the same four services. Visitors can select a room immediately or continue into a guided sequence. The service chapters are substantial linked sections, so navigation, search results and browser history can point directly to them. Existing specialist pages, shop, cart, account and scheduler keep their own routes.

| Frame | Layout and reading order |
|---|---|
| Desktop · 1440 × 900 | White 80 header. Entrance occupies the remaining 820 with a 5/7 copy and model split. Next, centre the building over a single row of four destination links. Resolve into a 7/5 sticky visual and scrolling editorial column. Release the visual after supplies. Follow with a 5/7 About spread, full-width trust band, 5/7 contact and form, then four footer columns. |
| Mobile · 390 × 844 | 60 header. Start copy 32 below it. Kicker, two-line headline, short description, quote and explore actions, then a 350 × 280 frontal poster. Follow with four compact index rows. Each chapter starts with its own 350 × 263 crop and ends with its action. About leads with the team statement. Then trust, tap-to-call, email, quote form, address, hours, coverage and stacked footer. No pinned visual. |

### Responsive grid

| Width | Columns / gap | Side inset / maximum content | Section padding per end | Composition |
|---|---|---|---|---|
| ≥1600 | 12 / 32 | 80 minimum / 1440 | 128 | Cap artwork with content. Extend the background to the viewport edges. |
| 1200–1599 | 12 / 24 | 48, rising to 64 at 1440 / 1440 | 96 | Full header and split chapters. Collapse navigation early if labels collide. |
| 768–1199 | 8 / 20 | 36 / 1080 | 72 | Compact header. Copy above model, 2 × 2 index, 4/4 static chapter spreads. Contact stacks below 960. |
| 360–767 | 4 / 16 | 20 / 560 | 56 | Single reading column. Use paired actions only where both fit. |
| 320–359 | 4 / 12 | 16 / fluid | 40 | Full-width stacked actions, smaller mark, wrapping labels and 4:3 imagery. |

Centre capped containers. At heights below 640 or during high zoom, release sticky artwork and let the entrance expand. Never clip copy to keep a scene above the fold.

## 02 / Design system

### Colour and state

| Token | Value | Application |
|---|---|---|
| Brand blue | #6E8FEF | Stair, glazing edge, decorative rules and selected room light. Pair with charcoal for text on this fill. |
| Deep blue | #39529A | Headings, links, active underline, primary fill and footer |
| Paper / stone | #FFFFFF / #EEEEEE | Reading surfaces and alternating chapter backgrounds |
| Ink / secondary | #202632 / #505B70 | Body and supporting text |
| Hairline / control edge | #D8DDE6 / #69748A | Decorative dividers / meaningful input borders |
| Hover / pressed | #304785 / #243766 | White-label primary actions and links on paper |
| Disabled | #E5E8EF with #505B70 | Unavailable controls with a nearby reason |
| Error / success | #A12432 / #176348 | Text and icons on white, accompanied by written feedback |

Primary uses white on deep blue. Secondary uses deep blue text and a directional arrow, underlined on interaction. On dark blue use white links with a persistent underline. Current navigation has a 2 px deep blue rule and programmatic current state. Keyboard focus uses a 2 px white separation plus 3 px #243766 outer ring, reversed on dark surfaces. Keep the outline clear of clipping. Never rely on blue alone to convey selection.

### Type

Values are size/line height. Use scalable type in implementation. Interpolate between reference widths, preserving the small-screen minimums. Josefin Sans falls back to system sans, Lato to Arial and sans-serif.

| Role | Face / weight | 1440 | 834 | 390 | 320 |
|---|---|---|---|---|---|
| Entrance H1 | Josefin Sans 600 | 80/84 | 64/68 | 44/48 | 38/42 |
| Section H2 | Josefin Sans 600 | 56/62 | 44/50 | 36/41 | 32/38 |
| Chapter H3 | Josefin Sans 600 | 40/46 | 34/40 | 30/36 | 27/33 |
| Index title | Josefin Sans 600 | 24/30 | 22/28 | 20/26 | 20/26 |
| Lead / team statement | Lato 400 | 22/34 | 20/30 | 19/28 | 18/27 |
| Body | Lato 400 | 18/28 | 17/27 | 17/26 | 16/25 |
| Navigation | Josefin Sans 600 | 16/22 | 20/28 | 20/28 | 18/26 |
| Actions / input labels | Lato 700 | 16/22 | 16/22 | 16/22 | 16/22 |
| Kicker / caption | Lato 700 / 400 | 14/20 | 14/20 | 14/20 | 14/20 |

Cap H1 at 88/92 on large screens. Use −0.02 em on display text and +0.08 em on uppercase kickers only. Use sentence case elsewhere except official names, menu labels and source statements. Body measure 55–65 characters, hero 38. Inputs use body size with regular weight.

### Space and surfaces

Use 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 72, 80, 96 and 128. Reserve 4 for icon alignment. Label to field 8, heading to paragraph 16, paragraph to action 24, hero action gap 20, editorial groups 32. Index entries have a 1 px top rule, 20 top padding and 12 between elements. Use square image edges, 4 px control corners, 52 high primary buttons with 24 horizontal padding and 48 minimum fields. Controls grow with text.

Only floating menus cast a shadow, 0 12 32 at 12% ink. Keep interface panels opaque. Borrow the building’s slab edges for rules and align image baselines with adjacent actions. Soft gradients belong solely to rendered daylight. Use the [material schedule](ART_DIRECTION.md#03--light-and-surfaces) for oak, stone, concrete, glass and metal.

## 03 / Section specifications

### A · Header and navigation

Place the [official horizontal PNG](https://i0.wp.com/urbina.ca/wp-content/uploads/2020/09/cropped-Urbina-Logo-Full.png?fit=975%2C182&ssl=1) on white, 205 wide desktop, 144 mobile, 128 small. Preserve its 975:182 ratio. The mark links home. Follow with Home, Services, Equipment Rentals, Janitorial Supplies, About, Contact and a filled **Request a Quote**. Keep quote visible on desktop throughout. This supersedes the earlier suggestion to reveal it after scrolling.

Services opens a white two-column disclosure with four numbered destination links and an overview link. Group specialist links under their corresponding area. Equipment Rentals and Janitorial Supplies in the main header jump straight to their chapters. Provide scheduler and shop shortcuts in the disclosure. Keep search, account and cart in the menu or footer and expose them in the store header.

After 80 px of scrolling, reduce header height to 68 and add a hairline. On compact screens show logo, Call and Menu. Menu opens a full-height, scrollable white sheet with Close, the same navigation, inline service disclosure, quote and utilities. A skip link precedes the mark. Offset anchor targets by the current header height plus 16.

### B · Entrance

Align the text block vertically with the central landing. Leave a full gutter between text and the render. Keep the upper windows and both ground bays visible. Render the following text independently of the artwork.

> THE ART OF A WELL-KEPT SPACE.
>
> **Spaces that feel cared for.**
>
> Urbina Enterprises Inc. provides residential and commercial cleaning, floor care, equipment rentals and janitorial supplies.

Break after “that” when space permits. Place **Request a Quote** and **Explore services ↓** 32 below the description. The first moves to the quote heading, the second to the service index. Both work on first paint. Use the same poster framing as the first live frame to avoid a jump.

### C · Service world

Under **Explore our services**, bring the stair to centre. Link numbers 01–04 to the room positions in the [section study](design/courtyard.svg). Use one accessible set of four links, each with its title, the opening sentence below and an arrow. Room clicks are pointer shortcuts to those links. Keep markers out of the tab order when they duplicate a link. On mobile use the entrance poster once, then ruled text rows with visible arrows. Selecting a destination jumps straight to the corresponding H3.

### D · Four chapters

Use these proposed summaries and actions. Preserve the detailed original pages listed in the [service register](FOUNDATION.md#2--published-service-inventory). The room and text share a number so visitors can match the index to a chapter without colour.

| Chapter and anchor | Visitor sees and learns | Interaction and onward route |
|---|---|---|
| 01 Residential Cleaning · #residential | “Choose scheduled cleaning or help with a specific job at home.” A bright room, linen and oak frame a two-part list. Show weekly, every two weeks, monthly and seasonal scheduling, followed by move-in/move-out, carpet, window, post-renovation and spring cleaning links. | Light crosses the rug as the room comes into view. **Request an in-home estimate** selects Residential Cleaning. Link to [scheduled services](https://urbina.ca/services/). |
| 02 Commercial Cleaning & Floor Care · #commercial | “Urbina provides commercial janitorial services and floor care.” Low-angle glazing and a continuous floor reflection lead to two ruled groups. Cleaning covers scheduled visits, carpets, window washing, checklists and reports. Floor care covers hardwood recoating, stripping and waxing, burnishing and recoating. | The floor highlight settles as the two groups align. **Request a commercial quote** selects this chapter. Link each treatment to its verified page and [commercial scheduling](https://urbina.ca/scheduling-cleaning/). |
| 03 Equipment Rentals · #rentals | “Rent equipment for carpet and floor cleaning, with products and instructions included.” Pair a verified image with three numbered steps for scheduling drop-off, receiving instructions and calling for pickup. Mention credit and debit at drop-off. | The stair leads down to the delivery bay. **Schedule a rental** opens [Rentals](https://urbina.ca/rentals/). **Ask about equipment** selects this service in the form. Keep pricing at its source. |
| 04 Janitorial Supply Sales · #supplies | “Order cleaning supplies, gloves, garbage bags and paper products online.” Align the shelves with a two-by-two category directory. Use verified photographs or text links. | Settle square to the shelves. **Shop supplies** opens the [store](https://urbina.ca/shop/). **Ask about supplies** selects this service. Use the shop landing page wherever category URLs are unconfirmed. |

On mobile, retain these different structures as a frequency list, two stacked treatment groups, numbered delivery steps and category links. End each chapter with **All services**. The final shelf edge aligns with the About divider.

### E · About Urbina

Pair a detail crop of the stair meeting the timber landing with the heading **About Urbina** and the original team statement. Leave 32 between the statement and the Contact link. On phones place the statement before the image. The team’s approach gives context to the trust line that follows.

> Urbina Enterprises Inc consistently strives to provide the most effective approach to professional cleaning services through the use of advanced equipment, thorough cleaning methods and relentless efforts. We ensure our services make a lasting impact to your business, home, life and happiness. - Urbina Team

### F · Trust

Set **Licensed, Bonded, Insured & Trained Staff** as a single H2 on white between two fine blue rules. Allow natural wrapping after the commas. Use 64 vertical inset on desktop and 40 on phones. Keep this static and free of seals. **Contact Urbina** leads directly to the contact methods.

### G · Contact and quote

Use **Contact Urbina** above a white contact column and stone form panel with 40 padding, reduced to 20 on mobile. Preserve the [contact page](https://urbina.ca/contact/) values below. The phone and email remain visible even if the form is unavailable.

- [1 (780) 712-6477](tel:+17807126477) · [Info@urbina.ca](mailto:Info@urbina.ca)
- 4924 1st Avenue Unit 202, Edson, AB T7E 1S9
- Monday-Friday · 9 am - 5 pm
- Edson, AB · Grand Cache · Hinton · Whitecourt · Everywhere In-between

On phones show Call and Email first. Keep **Request a Quote** as the form heading. Use visible labels and explain required fields. Proposed field order follows.

| Field | Rule and layout |
|---|---|
| Service | Full-width native select with four chapter titles and “Help me choose”. Require a choice. Service links preselect an editable value. |
| Name | Required, full width, name autocomplete |
| Email and Phone | Paired at ≥960, otherwise stacked. Require at least one, validate any supplied email, accept formatted phone numbers. |
| Community | Optional free text. Avoid implying a coverage decision. |
| How can we help? | Required, full-width multiline field, 120 minimum height |
| Send request | Full-width on phones. Show a direct phone alternative beside or below it. |

Validate on blur after edits and on submission. Example error “Enter an email address or phone number so we can reach you.” Associate errors with fields. Focus a linked summary after invalid submission. Keep all values on failure. While pending, show “Sending…” and prevent duplicate sends. Announce “Your request was sent.” only after server acceptance. On failure show “We couldn’t send your request. Try again or call 1 (780) 712-6477.” If delivery is unconfigured, show phone and email instead of an active submit button. Never place personal data in URLs.

### H · Footer

Close with the official mark on a white strip and the exact trust statement from F. Use a deep blue base with four groups for services, About and utilities, contact and hours, and service areas. Repeat the values in G from the same record. Include Home and Back to top. On mobile put contact first after the logo and keep links expanded. Omit copyright wording until sourced.

## 04 / Interaction contract

| Trigger | Behaviour | Keyboard, touch and fallback |
|---|---|---|
| Header scroll or menu toggle | Resize over 180 ms. Open disclosure with 140 ms opacity and 4 px travel. Close on outside click, Escape or navigation. | Enter or Space toggles disclosure. Tab follows document order. Modal mobile sheet slides 220 ms, keeps focus inside, makes background inert and restores trigger focus on dismissal. After navigation focus the destination instead. |
| Link, button or index focus | Colour and underline transition 140 ms. Pressed fill applies immediately. Highlight the linked room over 160 ms. | Show focus immediately. No camera movement on focus. One tap activates. Disabled buttons never submit. |
| Scroll into overview | Interpolate entrance to approach over the first viewport of travel. Progress follows native scroll in either direction. | Direct links update the hash and skip intermediate poses. Use an instant jump with a 180 ms poster blend. Browser Back restores position and focus. |
| Chapter enters | Use the [shot list](ART_DIRECTION.md#02--shot-list-and-camera). Interpolate over first 35% of chapter travel, hold 65%. Include landing within the rental transition. Mark the active index item when its heading enters the upper third. | No automatic focus changes or history entries on scroll. Tablet uses a short push-in only when enabled. Phones show stills. Provide a persistent “Use still images” toggle for animated views. |
| Editorial image reveal | Once, at 15% visibility, settle from 8 px below over 240 ms. Keep copy visible throughout. | Default content visible without scripts. Under reduced motion remove travel, fades, sticky scenes and interpolated jumps. |
| Specialist page, shop or booking link | Standard same-tab navigation with no exit delay. | Use real links. Preserve browser Back. No transition overlay on transactional pages. |

Use ease-out for interface reveals and linear mapping from scroll to a smoothed camera path. Pause rendering on holds, background tabs and offscreen scenes. The still-image preference overrides automatic capability detection.

## 05 / Component handoff

Names and inputs describe responsibilities only. Keep the homepage responsible for section order, selected service and visual mode. A single shared service record supplies menu labels, room targets, chapter text, verified URLs, images and form choices. One contact record serves header, form and footer.

| Component | Key inputs | Responsibility and relationship |
|---|---|---|
| SiteHeader / MobileNavigation | logo, links, current section, phone, quote target | Share one navigation tree. Header owns menu state and focus restoration. |
| HeroSection | headline, lead, actions, poster | Own first readable content and reserve space for the architectural view. |
| ArchitecturalWorld | poster, room poses, progress, highlighted room, motion mode | One shared renderer spanning entrance and chapters. Emit room selection to ServiceWorld. Keep the poster on load failure. |
| ServiceWorld / ServiceDestination | services, active ID, selection callback | Render the index and route both pointer hits and text links to the same anchors. |
| ServiceDetail | service, chapter layout, links, quote callback | Own the chapter heading, fallback crop and area-specific content. Share framing and vary the body by service. |
| AboutSection / TrustSection | statement, attribution, image, trust line, contact target | Render source-owned text with semantic headings. Reuse the exact trust string in the footer. |
| ContactSection / QuoteForm | contact, services, initial service, delivery status, submit handler | Contact owns alternatives. Form owns draft values, validation, pending state and feedback. Preserve edits on returning from another section. |
| SiteFooter | logo, service links, utilities, contact, trust line | Reuse source records and offer a return route. |
| PrimaryButton / SectionHeading | label, destination or action, state / level, ID, heading, number | Render links for navigation and buttons for actions. Match heading level to document hierarchy independently of size. |

## 06 / Asset and delivery gates

| Asset | Status and required treatment |
|---|---|
| Identity | Existing full logo identified in the [source register](FOUNDATION.md). Use the original at its native ratio with “Urbina Enterprises Inc.” as the home link name. Obtain an approved vector if available. Confirm licensed Lato 400/700 and Josefin Sans 600 webfonts and test fallbacks. |
| Model and posters | New production work. Build the [cutaway](design/courtyard.svg) as one modular scene. Supply a matching desktop entrance, frontal 5:4 mobile poster, four 4:3 detail crops and a landing close-up. Export responsive AVIF/WebP with fallback and intrinsic sizes. The diagram is a planning reference. |
| Business imagery | Review current rental and shop photography for rights and accuracy. Use an empty display bay or category text until matched. Avoid implied inventory. |
| Business dependencies | Verify production links replacing staging targets, menu-only service copy, form endpoint, delivery confirmation, scheduler and cart. Retain “Grand Cache” pending confirmation. Keep the separate 24/7 claim out of the hours block until clarified. Carry the [claim register](FOUNDATION.md#3--contact-and-claim-register) into migration review. |

### Accessibility and performance acceptance

Target WCAG 2.2 AA. Test normal text at 4.5:1, large text and meaningful interface boundaries at 3:1. Require 44 × 44 minimum standalone touch targets. Use landmarks, one H1, sequential headings, visible focus, labels and live status announcements. Decorative renders have empty alternatives when adjacent text carries the full meaning. Describe informative product photographs using verified names. Test reflow at 320 CSS pixels, 200% text resizing, 400% zoom, keyboard-only use and mobile screen readers.

Serve all headings, contact actions and service links in the initial HTML. Without scripting, expose navigation as ordinary links and use native form submission or direct contact. Prioritize the entrance poster, lazy-load later imagery and defer the optional renderer until essential content is ready. Target ≤250 KB entrance poster and ≤3 MB initial optional scene transfer. Skip the renderer on phones, data saving, reduced motion or unavailable WebGL. Drop dynamic reflections first if frame times regularly exceed 33 ms, then fall back to stills. Preserve scroll and form state on context loss. Measure LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1 at the 75th percentile once field data exists.

## 07 / Final implementation checklist

- [ ] Compare logo, contact details, claims, service text and destinations with the live site. Resolve missing product permissions and form ownership.
- [ ] Proof entrance and footer at 1920, 1440, 1200, 834, 390 and 320 widths. Test boundary widths, landscape, browser zoom and fallback fonts.
- [ ] Confirm no heading or CTA overlaps the model and the first screen works before 3D loads.
- [ ] Reach every chapter from navigation and the index. Check anchors, Back, keyboard focus, sticky offsets and the still-image toggle.
- [ ] Verify residential estimate and commercial quote preselection, rental scheduling, supply shopping, search, login and cart continuity.
- [ ] Test every field error, duplicate submission, network failure, retry and confirmed delivery in a test environment.
- [ ] Review contrast, touch targets, reading order and announcements. Repeat critical journeys with no WebGL, no JavaScript and reduced motion.
- [ ] Profile the transfer and rendering budgets on a midrange phone and desktop. Confirm contact and commerce remain available during asset failures.

These are acceptance checks for implementation. No interface, backend integration or device test is claimed in this phase.
