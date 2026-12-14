# 076: Shopping cart counter

Derive a cart total from quantities instead of storing a second drifting total.

## Run

Open index.html in a current browser. No packages, network or API key required. The notes app uses localStorage when permitted; use localhost if your browser blocks file-origin storage. Run `python3 -m http.server 8000` from the repository root and browse to this folder.

## Learn by building

1. Discover: interact with the finished example and describe its purpose.
2. Predict: change one input or control; write what should happen before trying it.
3. Understand: read app.js beside the live result. Identify input, state, transformation and rendering.
4. Experiment: change one operation and reload. Compare with your prediction.
5. Build: copy starter.js over app.js in a separate copy of this folder and implement the behavior.
6. Test: open test.html. Tests run against app.js, not starter.js. Inspect every failure; a pass is scoped to these checks.
7. Explain: describe why the implementation meets the objective and trace one boundary case.
8. Reflect: explain the common mistake below and how you would detect it.
9. Extend: Support several products using a Map of product IDs to quantities.

## Common mistake

Avoid independently incrementing quantity and total in different event handlers.

## Assessment

The supplied tests are executable acceptance examples, not exhaustive proof. Also verify keyboard operation where relevant, error handling, a new edge case and your explanation. Add at least one independent test before claiming the extension works.

## Files

index.html: semantic markup; style.css: presentation; app.js: finished implementation; starter.js: exercise starting point; tests.js: assertions; test.html: standalone browser check runner. All source is editable. This is a learning project, not a production-ready service.
