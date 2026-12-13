# Amer Karim — Hooke's Law and Elasticity

The page is Arabic throughout: heading, hints, labels, buttons, table rows, chart axis captions and every refusal message. Only the quantity symbols, the equations and the units stay Latin, each inside a left-to-right span. The Latin name Amer Karim stays in the title tag and the footer so the page can be found by that name.

The elasticity part of the Thanawiya physics course: the spring constant from a
force and an extension, springs side by side and end to end, the energy stored,
and the stress, strain and Young modulus of a wire.

Live page: <https://amerkarim2.github.io/Amer-Karim-Hookes-Law-Elasticity/>

## What it works out

- **Spring constant** from a known force and extension: k = F / x, with the
  energy stored ½kx² and the work done by the pull ½Fx shown beside it, so the
  two ways of counting the energy can be compared.
- **Two springs** with the same load: side by side (parallel) k = k₁ + k₂,
  end to end (series) k = k₁k₂/(k₁ + k₂), with the extension and the stored
  energy for each arrangement.
- **A wire under tension**: cross-section, stress F/A in MPa, strain x/L, the
  Young modulus by stress/strain, and the same modulus worked a second way
  (FL/Ax) as a check.
- **Work between two extensions**: ½k(x₂² − x₁²), negative when the spring is
  let back.

The page also draws the force-extension line and marks the point you entered, so
the slope can be read off as k.

## Why the numbers can be trusted

`lib.js` holds the maths and is loaded by both the page and the test suite. The
suite checks k = 50 N/m from 10 N over 0.2 m with 1 J stored, the parallel and
series rules for two and three springs, the extension and energy for each
arrangement with the same load, a wire (2 mm across, 2 m long, 1 mm extension
under 100 N) through area, stress, strain and modulus by both routes, the work
between two extensions in both directions, and every refusal.

## Run it

```sh
git clone https://github.com/amerkarim2/Amer-Karim-Hookes-Law-Elasticity.git
cd Amer-Karim-Hookes-Law-Elasticity
node --test        # 9 tests, Node 18 or newer
```

Open `index.html` in a browser for the page. No build step, no network calls.

## Files

- `lib.js` — every formula (UMD: `require("./lib.js")` in Node, `HookeLib` in the browser).
- `index.html` — the page: spring, two springs, wire, with the force-extension plot.
- `test/hookes-law.test.mjs` — maths tests and page-wiring checks.
- `.github/workflows/ci.yml` — runs the suite on Node 18, 20 and 22.

## Licence

MIT. See `LICENSE`.

Built by Amer Karim.