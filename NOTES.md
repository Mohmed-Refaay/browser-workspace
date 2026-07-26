# Notes

## Preferences
- Short + interactive lessons (5–10 min each), one concept per lesson.
- Comfortable with React/JS — don't over-explain JS syntax; do explain browser mechanics.
- Aims for staff+ scope: lessons should include a "how you'd talk about this in a design review" angle where relevant.
- Loves quizzes with tight feedback loops and small runnable demos.

## Teaching heuristics for this user
- Frame every browser concept in terms of a real perf implication or trade-off.
- Cite trusted primary sources (web.dev, MDN, Chrome team blogs, HTTP Archive) — never assert without a citation.
- Use retrieval-practice quizzes, not multiple-choice recognition.

## Lesson conventions
- Every lesson lives in `./lessons/` and links `../assets/style.css` in `<head>`.
- Every lesson that uses `.quiz` blocks links `../assets/quiz.js` at the end of `<body>`.
- Do **not** inline the shared component styles (`.demo`, `.callout`, `.quiz`, `table.compact`, `.meta`, `.eyebrow`, `.lesson-footer`) — they live in `assets/style.css`. Only inline styles for genuinely lesson-unique visuals.
- If a new visual pattern appears in two lessons, promote it into `assets/style.css` (or a new component file under `assets/`) before it drifts.
- Lesson filenames: `NNNN-dash-case-name.html`, sequential; complementary lessons use an `NNNNb` suffix.
- Follow-up questions the user asks after a lesson go under "Concept notes" below, so the answer survives the chat.
- Each teaching session gets a short log at `learning-records/YYYY-MM-DD-<topic>.md`: what was probed, what was missed, corrections given, and the next step. Probe *before* the lesson where possible — it marks the holes first.
- Older lessons 01–06 still inline redundant `.demo` / `table.compact` rules. That's fine — they override the shared sheet identically. Don't retrofit unless asked.

## Concept notes

### Why a Blob clones by handle (follow-up to Lesson 05b)
- A `Blob` object is a thin wrapper: `size`, `type`, and an opaque reference to a byte sequence the user agent owns. In Chromium that reference is a refcounted `BlobDataHandle` (UUID + Mojo pipe) pointing at an entry in the browser-process `BlobRegistry`; the bytes may sit in browser memory, shared memory, or a temp file on disk. A `File` is just a path + range, so a 2 GB File costs a few hundred bytes in the renderer.
- Structured clone serializes the UUID/size/type and increments the refcount — two JS objects in two agents over one byte sequence, O(1) in payload size. The blob URL store is the same registry keyed by `blob:` URL, which is why a missing `revokeObjectURL` pins the bytes.
- Sharing is only safe because of two properties together: **immutability** (no API mutates a Blob; `slice()` returns a view) so concurrent readers need no memory model, and **async opaque reads** (`.text()`, `.arrayBuffer()`, `.stream()`) so a read can become an IPC round trip or a disk read.
- `ArrayBuffer` fails the first test — synchronously writable through typed-array views, so sharing would be an undefined data race. Hence copy or transfer (exclusive ownership). `SharedArrayBuffer` is the deliberate exception and costs a formal memory model, `Atomics`, and COOP/COEP.
- Plain objects/Map/class instances fail the second — they're pointer graphs in one isolate's GC heap; sharing would need a concurrent shared heap. So they're deep-copied and the prototype (a pointer into *this* realm) is dropped. Functions and DOM nodes are bound to a realm/document outright → `DataCloneError`.
- Same shape elsewhere in the platform: `File`, `CryptoKey`, `FileSystemHandle` clone by handle; `ImageBitmap` is transferable rather than shared because it may back a GPU texture with single-owner semantics.
- Nuance: a `File` is immutable as a Blob, but the disk file isn't. The spec's snapshot state means reading after the user edited the file throws `NotReadableError` instead of returning different bytes.
- Design-review test: "is it immutable and is its read path async?" → share the handle. Mutable binary the receiver consumes → transfer. Mutable and both sides need it live → SAB + Atomics + cross-origin isolation, which is an architectural commitment.
