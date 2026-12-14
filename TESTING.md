# Verification and feature completion

Verified December 14, 2026, in a current Chromium-based browser and local Node.js.

## Passed

- 100/100 finished project implementations in the all-project browser runner.
- 258 actual browser assertions, zero failed assertions. Covers pure outputs, DOM rendering, form submission, interactive state, game outcomes, and selected canvas controls.
- 60 Node.js computation test cases, with 120 independently authored expected examples.
- Workshop: search and selection, source edit applied to execution, deliberately wrong arithmetic failed a check, restored source passed, incomplete starter failed.
- Assessment gating, IndexedDB persistence across reload, journal persistence, coaching prompt generation/copy, standalone HTML download, versioned backup download and backup import.
- Phone-width workshop check: document did not overflow at a 390px viewport. Native dialog opening/closing and keyboard tab activation are included in browser checks; a complete assistive-technology audit was not performed.
- Standalone folders contain finished HTML/CSS/JS, starter JS, browser test entry, assertions and README. Every source script checked for JavaScript syntax. ZIP and integration integrity checked during packaging.

## Delivered

- [x] 100 distinct working mini projects across ten paths.
- [x] Editable source, line numbers, indentation and keyboard exit; isolated runnable preview.
- [x] 100 static explained lesson pages with complete source and build rubrics, plus a browsable lesson index.
- [x] Per-project starter, finished source, expected behavior, hints, pitfall, extension and executable checks.
- [x] Optional prompt studio assembled from current source and actual check results.
- [x] Local experiments, journal, assessed snapshots and versioned backups.
- [x] Individual finished-folder ZIPs, edited single-page export, complete repository archive.
- [x] Detailed quick start, button handbook, troubleshooting, GitHub setup and FTP instructions.
- [x] Guide catalog, ordered learning paths and sitemap update.

## Scope and unverified areas

This is a collection of educational mini projects. Checks are authored acceptance examples, not exhaustive certification of all inputs, accessibility, security or mastery. Some controls and algorithms have deliberately stated constraints. The pixel art starter uses pointer interaction, with keyboard support offered as an independent extension. Game decks and opponent sequences are deterministic for reproducible teaching; randomization is an extension.

The editor is a plain-text editor with line numbers and indentation, not a full IDE or syntax highlighter. Source runs only when requested. An infinite loop in learner code can still hang a browser tab. The preview blocks external connections and same-origin access. Local notes use an explicit memory fallback in the sandbox; standalone notes can use localStorage where permitted.

No live server upload or GitHub repository publication was performed. The existing site's PHP homepage and guide library use the supplied JSON data; PHP runtime integration is not locally tested because PHP is unavailable. The homepage already selects newest guides, so the new dated catalog entry is featured automatically without replacing index.php.

## Reproduce

Run `node --test tests/logic.test.mjs` for pure computation. Serve the repository over HTTP, open `tests/browser.html`, and select Run all 100 projects. Each standalone project also has `test.html`. Workshop Run checks tests your current edits, unlike the collection runner which tests the original finished examples.
