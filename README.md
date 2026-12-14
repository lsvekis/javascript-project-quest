# 100 JavaScript Project Quest — DiscoveryVIP

One hundred complete small browser projects with a searchable learning workshop, editable HTML/CSS/JavaScript, isolated live previews, executable acceptance examples, source walkthroughs, build challenges and optional AI coaching prompts.

**Suggested repository:** `javascript-project-quest`  
**Intended URL after you create it:** https://github.com/lsvekis/javascript-project-quest  
**Website guide after upload:** https://discoveryvip.com/javascript-project-quest/

## Start

No package installation is needed. From this folder:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/. The academy uses fetch and ES modules, so use HTTP(S), not file://. Individual projects under `projects/` have ordinary HTML/CSS/JS and can also be opened directly; use localhost for reliable browser storage behavior.

1. Select a project and interact with the finished preview.
2. Predict one change before editing source.
3. Read the walkthrough and edit HTML, CSS or JavaScript.
4. Run preview to apply edits; Run checks executes assertions against your current code.
5. Use Load starter for an incomplete scaffold; Restore finished code is the reference.
6. Explain the result in your journal and test an independent extension.
7. Save locally and export a versioned backup. Download working HTML exports edits; finished-folder downloads export the original reference.

Detailed instructions: [Workshop handbook](help.html). Account upload: [GitHub setup](GITHUB-SETUP.md).

## Ten learning paths

001–010 Everyday calculators; 011–020 Text detectives; 021–030 Array adventures; 031–040 Structured data; 041–050 Time and planning; 051–060 Browser utilities; 061–070 Interface workshop; 071–080 Useful local apps; 081–090 Canvas playground; 091–100 Game arcade.

## Source layout

- `index.html`, `help.html`, `assets/`: guide and editor.
- `projects/001-...` through `projects/100-...`: one independent folder per finished project, with starter source, README and browser checks.
- `tests/`: 60 pure-computation test cases (two independently authored examples each) plus an all-100 browser acceptance runner.
- `downloads/`: the 100 finished-project ZIP files. The separately distributed repository ZIP also bundles the workshop.

## Tests

```sh
node --test tests/logic.test.mjs
```

Use a current Node.js with the built-in test runner. Open `/tests/browser.html` through your local server and select Run all 100 projects. Standalone `projects/.../test.html` runs checks for one project. See TESTING.md for verified scope and limits.

## Principles and limits

No API keys, build tools, dependencies or remote model calls. The workshop stores source and notes locally in IndexedDB when available and exports versioned JSON backups. Preview projects run with opaque origins, scripts allowed, external connections blocked. LocalStorage projects use a disclosed session-memory fallback in that sandbox. Standalone exports are ordinary unsandboxed user-run source.

These are educational mini projects, not production services. Each has an independent challenge and a documented pitfall. Author-written acceptance checks are scoped examples; they do not certify mastery, security or full accessibility. Some canvas controls require an additional keyboard interaction as an explicit extension. Test new requirements independently.

No license is selected automatically: repository ownership and licensing are the account owner's decision. Add a LICENSE file before inviting reuse under specific terms.
