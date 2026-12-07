<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Homepage sections live in `src/components/home/*`, one file per section, assembled in `src/routes/index.tsx`. Why: each section copies a different reference site and is reviewed on its own.
- Every image slot uses `Placeholder` (`src/components/home/placeholder.tsx`) with its final aspect ratio and a content label; real photos are passed as `photo` from `photos.ts` (Lovable Assets pointers, sourced only from bluellama.events) and fill the frame with object-cover. Why: swapping a picture must never move or resize the approved frame; slots without a real photo fall back to the labelled box.
- Links to Blue Llama's other pages use plain `<a href>` with the live site's exact paths from `site-links.ts` until those routes exist. Why: URLs must stay identical for SEO, and `<Link>` would require routes that are not built yet.
- Scroll reveals are opt-in via `data-reveal` (stagger with `delay()` from `motion.ts`) and driven by one page-level `useScrollReveal()`; content stays visible until the hook runs. Why: one observer, no hidden content without JS, reduced-motion respected in CSS.
- Brand colours are tokens in `src/styles.css` (ivory, sand, ink, llama, gold, placeholder, paper); body text, headings and dark areas use the `ink` token (its value is the client's chosen dark; never hard-code it) — no slate or any blue-grey; `llama` now holds the live site's brand black (name kept to avoid churn); gold is for lines and small ornaments only; italic emphasis on dark backgrounds is Ivory italic. Why: values come from the client's live brand and change in one place.
- Motion transforms never share an element: parallax goes on a wrapper, hover on the inner `.polaroid`, the hero zoom is the only transform on its `<video>` (fade is opacity only). Why: two transforms on one element override each other.
- The hero zoom is the CSS `heroZoom` animation on the `<video>`; testimonials use one finite track in a sticky section, mapping vertical scroll to horizontal travel with requestAnimationFrame and releasing after the last card. Reduced-motion visitors use arrow controls without pinning. Why: the client wants to scroll through the testimonials before the page continues, without trapping wheel or touch input.
- Hero film configuration lives in `photos.ts` with an uploaded Lovable Asset source, matching poster and playback offset; the video seeks to that offset on metadata load and loop restart. Why: client uploads replace earlier films without changing the hero layout.
- Sizes come from the scale utilities in `src/styles.css`: `type-h1/h2/h3`, `type-body`, `type-nav`, `eyebrow`, `btn`, `container-bl` (1200 + 32px gutters), `section-pad` (72/96/120). Use these instead of ad-hoc px classes; text sizes lean toward the reference sites (mem://design/type-spacing-scale). Why: sizes change in one place and must match the references.
- Every reveal is 400ms from opacity 0.15 (never 0), triggered at 10% visibility; the `data-reveal` value only changes the movement: `arch` rises 32px, `image` (Placeholder default) keeps the frame still while the image zooms, `line` draws a 64px divider. Why: the client wants the page to read as present at all times; the fade is polish, not a gate.
- Header: logo left, then one `ml-auto` group (nav, social icons, black Schedule button) with fixed gaps, never space distributed across the bar. Why: matches Emily Dumont's right-hand cluster.
- Press names in `featured-in.tsx` are the publications' own logo files (Lovable Assets in `src/assets/press`), never retyped wordmarks. Why: the client wants the real logos.
- The hero shows Jean's light logo above the H1 instead of a typed brand name, and has no scroll cue. Why: client request, round 4.
- `link-rule` (underlined caps text link) is for secondary links only; booking stays a `btn`. Why: Emily Dumont's link style without weakening the one CTA.
- Each inner page has its own folder of sections (`src/components/wedding/*` for Wedding Planning) plus a `content.ts` holding Jean's words verbatim; shared pieces (header, ticker, closing block, footer, `Placeholder`, `photos.ts`) are imported from `src/components/home`. Why: one section per file is reviewed against its own reference; copy is checked in one place.
- Built pages keep the live site's address as the route file name; a shorter address the client asks for is a 301 redirect route to it. Why: URLs must stay identical for SEO.
- `SiteHeader` takes `overFilm` (default true); pages that do not open on a film or full photo pass `false` so the bar starts solid ivory. Why: ivory nav text is only readable over the film.
- Inner pages wrap their content in `.wp-page`: photos settle over 1200ms and zoom to 104% on hover; no slideshows or carousels there, and parallax only where the client names one photo (`useParallax` on a wrapper). Why: client's motion brief for inner pages; the homepage keeps its own 400ms rule.
- A photo that crosses a section seam is positioned from the later section (negative offset, section `relative z-10`), and sections it crosses never use `overflow-hidden`. Why: the client wants images to flow between sections; clipping or stacking order would cut them.
- Timed text (`RotatingLines`) takes its lines and interval from the page's `content.ts` and always has a pause button. Why: real testimonials will replace the lines without a redesign.
- Services of one family render through one shared block component (`ServiceBlock` on the Corporate page), never a separate layout file per service. Why: the client wants a family to read as one repeated design.
- Content Jean has not supplied is left out, not boxed: team members are `PENDING.members` entries (empty until she names people) on one shared card; made-up prototype samples are marked as such in the page's `content.ts`. Why: the client wants no placeholder boxes, and samples must never be mistaken for real facts.
- On-load animations are CSS keyframes on the element, not `data-reveal`. Why: `useScrollReveal` shows on-screen elements at once.
- The approved demo gallery is isolated under `.portfolio-page`, with its own section files and palette/type overrides; other pages keep their existing design. Why: a page-specific exact-match request must not restyle the entire website.
- The demo's fixed photo collection and categories live in `portfolio-content.ts`; category selection stays in the URL and all visible tiles share one LightboxProvider. Why: filters survive reload and the viewer follows the selected collection.
