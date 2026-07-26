# 2026-07-26 — Observer APIs (pre-read probe)

**Focus:** Lesson 06 — Observer APIs. Probed before reading, to mark the holes first.

## Probes and results

| # | Probe | Result |
|---|-------|--------|
| 1 | Two perf problems with `scroll` + `getBoundingClientRect()` | **Partial.** Got forced layout on the second attempt, unprompted. Missed the off-cadence/high-frequency half. |
| 2 | How `ResizeObserver` avoids an infinite loop when a callback resizes its own target | **Miss.** No prior exposure. |
| 3 | Which observer for lazy-loading vs. one-shot measurement | **Miss.** No prior exposure. |

## Corrections delivered

- **Forced synchronous layout.** `getBoundingClientRect()` flushes pending style + layout before answering. Interleaved with DOM writes in a loop, that's layout thrashing — many layout passes per frame instead of one.
- **Off-cadence handlers.** `scroll` fires faster than the frame rate and is not aligned to the rendering steps, so work is repeated and discarded; a non-passive listener can also block a compositor-driven scroll. Pre-observer fix: record position in the handler, measure inside `requestAnimationFrame` (lesson 03's read-then-write discipline).
- **`ResizeObserver` loop protection.** Notifications are delivered in depth-ordered passes; each pass only handles observations deeper than the last, which guarantees termination. Anything still undelivered fires an error event on `window` and is deferred to the next frame. Console text: `ResizeObserver loop completed with undelivered notifications` (older: `loop limit exceeded`). Benign but real — a very common noisy entry in production error tracking.
- **Tool selection.** `IntersectionObserver` for lazy-loading. Not for measurement, despite exposing `boundingClientRect`: it only fires on threshold crossings and delivery is async/coalesced, so the rect can be stale. `ResizeObserver` for reacting to size change over time. For a one-shot "where is this right now", just call `getBoundingClientRect()` — a single synchronous read is fine.
- **Unifying rule:** observers are for *reacting to* changes, not for *asking about* current state.

## Carry-forward

- Concepts 2 and 3 were cold — verify retention after the lesson, don't assume the explanation stuck.
- Strength observed: self-corrects toward the more precise mechanism when given a second beat to think. Worth leaving space rather than confirming the first answer.

## Next

Read `lessons/0006-observers.html`, then re-answer probes 2 and 3 from memory.
