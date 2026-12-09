# Pictogram Legend Scale Lab

Build a pictogram from small counts and inspect how unit size and partial symbols change the displayed values.

[Open the browser app](https://surfingcoder.com/apps/pictogram-legend-scale-lab/)

![Browser capture of the working app](docs/demo.webp)

Enter two to six rows with distinct labels and nonnegative whole counts. Choose a scale large enough to keep every row within 24 symbols. No external information is used.

Fit scale to 24 symbols selects the smallest integer unit size that fits every row in the current symbol mode. Whole-symbol mode may fit with a smaller unit size because it drops remainders.

## Run locally

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

## Verify

Run `node --test` with Node.js 22 or newer.
