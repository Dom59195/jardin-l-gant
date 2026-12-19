<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Use Embla with its Auto Scroll plugin for the Google reviews carousel, keeping drag and arrow navigation; a continuous track makes automatic movement visible and reliable.
- Centralize font families and shared title treatment in src/styles.css and load fonts in the root head; this keeps typography consistent across all pages.
- Keep the tax-credit explanation and editable invoice simulation in the dedicated homepage section, with calculations rounded to cents in the tested browser-safe module; this keeps fiscal arithmetic separate from presentation and avoids server calls.
- Render the supplied SAP and tax-credit logos through one shared component with individually selectable transparent assets; this preserves their proportions while allowing separate placements without changing the company identity.
- Render the service-area map with Google Maps JavaScript loaded near the viewport in an effect, preserving its frame dimensions; this keeps SSR safe and retains the managed map connection. Keep the standard basemap and its attribution.
- Clip service-area geometry to the Natural Earth 1:10m France boundary before rendering it on the Google Maps Data layer; this prevents Belgian territory from being highlighted. Source commune positions from geo.api.gouv.fr, keep geographic rule tests, and retain source attribution in src/data/README.md.
- Store each project's cover, own photo array and details together in src/lib/projets.ts; the shared portal lightbox receives only the selected project and navigates its photos locally, never other projects. Keep details stacked on mobile and avoid fabricated duration, area or work stages.
- Keep project category selection in validated URL search and filter both supplied and loaded projects through the browser-safe category helper; direct links stay shareable without changing stored project data.
- Persist quote submissions through a validated server function and an idempotent, rate-limited database operation; owner reads use browser RLS and a separate role table, never public access. Email notifications must wait for a verified sending domain.
- Link each emailed quote request to one clients_avis row through the database trigger and unique quote_id; backfill and retries stay idempotent, and review emails are sent only by an explicit admin action.
- Keep project reads public, enforce project writes through the protected admin role, and require both that role and matching storage owner_id for photo uploads, deletion and listing; public photo URLs remain usable without exposing the file inventory.
- Generate the sitemap from explicit route staticData decisions using the versioned helper; exclude private routes and omit lastmod unless backed by page-specific content timestamps to prevent stale inventories and misleading dates.
- Use the local official Nord commune dataset and browser-safe fuzzy search for admin project location suggestions; this keeps typing fast and offline while leaving manually entered locations editable.
- Keep admin projects and quote requests in separate tabs, defaulting to projects; quote volume must not push project editing down the page.
- Render the before/after reveal with opposite composited translations and one animation-frame update, cache gesture bounds, and capture touch only after horizontal intent; this avoids repainting images and preserves native vertical scrolling without moving the slider.
- Load public projects through one session-free, validated Query shared by route loading and menu preloading, with a short cache and eager first covers; this removes duplicate post-render reads and prevents blank navigation while retaining public RLS.
- Lazy-load the public gardening assistant panel only when opened, retain its single AI SDK UIMessage conversation in memory across public navigation, and compose it with AI Elements; this preserves initial performance without persisting visitor exchanges.
- Open the persistent assistant inside a native full-viewport modal dialog, lock body scrolling, wrap Tab/Shift+Tab between visible enabled controls, close via native Escape cancellation, and restore launcher focus after closing; explicit wrapping avoids browser-chrome focus escape, and asynchronous answers must not steal keyboard focus.
- Route assistant streaming through the same-origin validated public endpoint and the Gateway SDK, adapting native events into UI message events; this keeps secrets server-only and sends the complete bounded history without silent truncation.
- Claim assistant usage atomically through a service-role-only database operation before inference, using daily IP fingerprints and expiring counters; this enforces shared cost limits without storing conversation content.
- Keep public business/service/breadcrumb JSON-LD in the browser-safe SEO module, with the establishment ID shared across routes and self-referencing canonical links on leaves only; this prevents duplicate identities and misattributed pages without adding visible content.
- Serve responsive WebP renditions of fixed public photos through asset pointers, preload only the homepage's first photo using its exact srcset/sizes, and retain uploaded project originals; this reduces mobile image weight without changing composition or the admin album.
- Keep service, locality and advice content in typed editorial data with explicit leaf routes and Outlet-only hub parents; shared presentation avoids duplicated page structure while preserving unique copy and route metadata.
- Use stable service IDs in the projects' nullable prestations array and one browser-safe matcher for admin, gallery and editorial pages; explicit selections override legacy title/type inference to prevent misattribution. Invalidate the shared public Query after admin writes. Keep exact commune matching and omit empty local galleries.

- Keep licensed service illustrations in the editorial service image registry, separate from actual project and locality photos; this prevents stock photos being attributed to Blondel Jardin jobs. Record source and license with every illustration.
- Keep conseils RLS, legacy URLs and explicit publication for private drafts.
- Merge leaf SEO with self-canonicals; sitemap omits hidden content.
- Retain album originals; resolve optional WebP copies after browser uploads for SSR safety.
