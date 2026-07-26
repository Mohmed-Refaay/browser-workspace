# Resources

High-trust, primary sources. Everything taught in this workspace should be traceable to one of these.

## Foundational — rendering pipeline & browser internals
- **[How Browsers Work — Tali Garsiel & Paul Irish](https://web.dev/articles/howbrowserswork)** — the canonical long-form. Dated in places but the mental model is still correct.
- **[Inside look at modern web browser (4-part series) — Mariko Kosaka, Chrome team](https://developer.chrome.com/blog/inside-browser-part1)** — process architecture, navigation, renderer process, compositor. Best modern overview.
- **[Life of a Pixel — Steve Kobes, Chrome team (talk)](https://www.youtube.com/watch?v=K2QHdgAKP-s)** — how a pixel gets to your screen in Blink. Watch at least once.
- **[The Anatomy of a Frame — Aerotwist / Paul Lewis](https://aerotwist.com/blog/the-anatomy-of-a-frame/)** — what happens in a single 16.6ms budget.

## Performance & metrics
- **[web.dev/performance](https://web.dev/performance)** — Google's canonical perf guidance. The Core Web Vitals docs (LCP, INP, CLS) are must-reads.
- **[Rendering Performance — web.dev](https://web.dev/articles/rendering-performance)** — RAIL model, the pixel pipeline, layer promotion.
- **[Optimize INP — web.dev](https://web.dev/articles/optimize-inp)** — INP replaced FID in March 2024; this is the current interactivity metric.
- **[HTTP Archive Web Almanac](https://almanac.httparchive.org/)** — real-world data on what the web actually does. Great for staff-level "here's what most sites do" claims.

## APIs (deep references)
- **[MDN Web Docs](https://developer.mozilla.org/)** — the reference. IntersectionObserver, ResizeObserver, requestIdleCallback, Web Workers, etc.
- **[web.dev — APIs](https://web.dev/explore)** — task-oriented API guidance from the Chrome team.

## The event loop & scheduling
- **[Jake Archibald — In the Loop (JSConf.Asia 2018)](https://www.youtube.com/watch?v=cCOL7MC4Pl0)** — the definitive event loop talk. Microtasks, macrotasks, rendering.
- **[Philip Roberts — What the heck is the event loop (JSConf EU 2014)](https://www.youtube.com/watch?v=8aGhZQkoFbQ)** — the classic intro. Watch first if event loop is fuzzy.

## Networking
- **[High Performance Browser Networking — Ilya Grigorik](https://hpbn.co/)** — free online. The book for understanding how the network shapes browser perf.

## HTTP headers, origins & security (lessons 08–12)
- **[MDN — HTTP headers reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers)** — the index to check any header against.
- **[web.dev — Prevent unnecessary network requests with the HTTP Cache](https://web.dev/articles/http-cache)** — the canonical caching decision tree.
- **[Fetch Standard — CORS protocol](https://fetch.spec.whatwg.org/#cors-protocol)** — normative source for the safelists; go here when MDN is ambiguous.
- **[web.dev — Understanding "same-site" and "same-origin"](https://web.dev/articles/same-site-same-origin)** — the distinction behind most cookie bugs.
- **[web.dev — Why you need "cross-origin isolated"](https://web.dev/articles/why-coop-coep)** and **[making your site cross-origin isolated](https://web.dev/articles/coop-coep)** — the Spectre-to-COOP/COEP story end to end.
- **[web.dev — Mitigate XSS with a strict CSP](https://web.dev/articles/strict-csp)** — nonces and `strict-dynamic`, with the data on why host allowlists fail.
- **[Chrome — Early Hints](https://developer.chrome.com/docs/web-platform/early-hints)** and **[User-Agent Client Hints](https://developer.chrome.com/docs/privacy-security/user-agent-client-hints)**.
- **[securityheaders.com](https://securityheaders.com/)** — quick external audit of any origin's response headers.

## People to follow
- **Addy Osmani** — perf patterns, Core Web Vitals, image optimization.
- **Jake Archibald** — event loop, service workers, sharp-edge browser mechanics.
- **Surma** — off-main-thread, workers, WASM.
- **Paul Lewis / Aerotwist** — rendering perf.
- **Rick Byers, Steve Kobes** — Chrome team on rendering & input.

## Communities (for wisdom, once knowledge is scaffolded)
- **[web.dev/live](https://web.dev/live/) & Chrome Dev Summit talks** — annual, canonical.
- **[perf-tooling.today](https://perf-tooling.today/)** — curated perf tools list.
- **r/webdev, r/javascript** — mixed quality; useful for real-world perf war stories.
- **Frontend Masters / Performance forums** — paid but high-signal.

## Gaps
- No single curated reference for the _interaction_ between the main-thread event loop and the compositor thread. Most sources treat them separately.
