# Blue Llama Events — Homepage

One homepage built section by section from the three reference sites, wearing Blue Llama's colours and fonts. Every image and video is a labelled placeholder box at its final size and shape. All wording comes from your prompt and the blueprint, unchanged.

## Page order

```text
Header (sticky, transparent → ivory)
1  Hero ............................ Aubrey & Brandon + Alison Mae split labels
2  Word ticker (Sand) .............. Emily Dumont
3  Letter to the couple (Ivory) .... Alison Mae intro block
4  Two doors (arch cards) .......... Emily Dumont service cards
5  What makes us special ........... Alison Mae collage (3 unequal images around text)
6  Polaroid gallery (Sand) ......... Alison Mae polaroids
7  Name story (Midnight Ink) ....... Aubrey & Brandon "Behind the Lens" + quote band
8  How it works (zig-zag) .......... Emily Dumont "Working together is simple"
9  Testimonials slider ............. Emily Dumont "Dreamy Days"
10 As featured in .................. press-name strip
11 Closing call (Llama Blue) ....... Emily Dumont closing block, arch breaking out top-right
Repeating-name band + Midnight Ink footer
```

## Section notes

- **Header:** logo text left; Wedding Planning · Corporate & Social Event Planning · Our Team · Gallery · More ▾ (FAQ · Publications · Blog · Book Online); Schedule a Consultation button right. Turns solid Ivory with a thin gold line after 80px. Phone: logo, small Schedule button, menu icon opening a full-screen Midnight Ink menu with large serif links.
- **Hero:** full-screen placeholder with a dark veil at the bottom, slow 100%→106% zoom over 12s, split labels left and right, eyebrow, H1 with *Chicago* in italic blue, subline, button, "Scroll ▾" cue. Text rises in. The same full-screen box also carries the second label: HERO VIDEO (optional) — 10–15 sec event clip, muted loop — 1920 × 1080.
- **Ticker:** huge italic serif words on Sand, slow continuous loop, pauses on hover.
- **Letter:** centred statement, letter paragraph and sign-off, no image.
- **Two doors:** two arch-topped 3:4 / 4:5 placeholders with title, line and LEARN MORE; right card sits 96px lower; image zooms slightly on hover.
- **What makes us special:** left 3:4 raised 40px, right 2:3 lowered 80px, small 3:2 overlapping the left image's bottom corner, text in the middle. The body text is Jean's current site wording, copied word for word from bluellama.events (it isn't in the blueprint itself), with its links to Wedding Planning, Corporate Events and The Knot. Then the gold-outline culture chips, the caption, MEET OUR TEAM button and BOOK A CONSULTATION text link.
- **Polaroids:** five frames on Sand with white borders (14px sides, 40px bottom), soft shadow, alternating tilts, uneven heights, slight overlap, centre one largest. Hovering straightens and lifts a frame. On phones they become a swipeable row. Caption and VIEW OUR GALLERY.
- **Name story:** giant stacked Whimsical / Meticulous / Personal with the ABOUT US — THE NAME label and paragraph beside them, then a tiny gold diamond and the large italic quote, centred.
- **How it works:** label, headline, three steps marked with script *one / two / three*, each with its own 3:2 placeholder. Step two's image sits below its text. BOOK A CONSULTATION.
- **Testimonials:** "Love notes from our couples." One slide at a time with arrows, dots and "Item x of 3". Each slide pairs a photo placeholder with the quote, as on the reference. The quote is the placeholder text you gave, signed A BLUE LLAMA COUPLE. It's fully built here and easy to hide later.
- **As featured in:** small label, one quiet row of the seven names in muted ink, turning blue on hover.
- **Closing:** Llama Blue band with a big serif headline, a support line and an ivory BOOK A CONSULTATION button. A 2:3 arch placeholder on the right breaks out above the band's top edge.
- **Footer:** a slow marquee of BLUE LLAMA EVENTS on Ivory. Then a Midnight Ink footer with the centred name, both offices, the email, the link list, the social text links, the line and © 2026.

## Motion (whole page)

Each section fades up 24px over about 700ms, once, with a slight stagger. Placeholders zoom softly from 105% to 100% as they appear. Buttons shift from blue to Midnight Ink. Text links get a gold underline that slides in. Visitors who turn off motion get none of these effects.

## Screen sizes

Layouts stack on phones and tablets. Offsets and overlaps shrink but stay, placeholders keep their shapes, and the page never scrolls sideways. I'll check it at 390, 768, 1280 and 1920 wide, and compare it against screenshots of each reference section.

## Things to know

- Only the homepage is built. Menu and footer links use the site's existing addresses (/about, /ourgallery, /book-online…). Until those pages exist they open the "page not found" screen.
- Every button goes to /book-online, except LEARN MORE (the two service pages), MEET OUR TEAM (/about) and VIEW OUR GALLERY (/ourgallery), as the blueprint maps them.
- Llama Blue #2F4C8A is used as given. The blueprint says to swap in the exact blue from Jean's logo later.
- Spacing is matched by eye from the live reference pages and screenshots, not measured from their code.

## Technical details

- TanStack Start, single route `src/routes/index.tsx` with its own head() title and description. Sections live in `src/components/home/*`, plus shared `Placeholder`, `Reveal` (IntersectionObserver, runs once) and `Marquee` (CSS keyframes, pause on hover) components.
- Fonts come from a Google Fonts `<link>` in `__root.tsx` head (Cormorant Garamond 500/600 plus italic, Jost 400/500), mapped to `--font-display` / `--font-sans` tokens.
- Colour tokens go in `src/styles.css` as oklch (ivory, sand, ink, llama blue, gold, slate, placeholder fill), mapped onto the shadcn variables and the @theme block. No hard-coded colours in components.
- The placeholder is a box with an aspect-ratio, a #EDEAE3 fill, a 1px dashed gold border and a centred uppercase label. The arch variant uses a large top radius.
- The header listens to scroll for the 80px state. The mobile menu is a fixed full-screen overlay with body scroll lock. The More dropdown opens on hover or focus and works with the keyboard.
- The testimonial slider is a small custom component (state index, arrows, dots, swipe). The polaroid mobile row uses horizontal scroll-snap.
- `prefers-reduced-motion` turns off the zoom, marquees and reveals in CSS. The root placeholder meta and the blank-page placeholder get replaced.
- Checks: a Playwright run at 4 widths for no sideways scroll, the header state change, the mobile menu and the slider; then the build log.
