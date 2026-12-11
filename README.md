# Amer Karim - Organic Chemistry

The organic chapter of the Thanawiya chemistry course as a working page: the four homologous series with
their general formulas, the molecular formula of any member, its molar mass, the oxygen its combustion
needs and what that gives, the isomer counts of the first alkanes, and the next member up the series.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **The series table**: alkane, alkene, alkyne and alcohol, each with its general formula, an example and
  whether it is saturated.
- **Any member**: the molecular formula from `n`, the molar mass, the combustion (oxygen needed, carbon
  dioxide and water produced), and the next member up.
- **Isomer counts** for the alkanes from one to eight carbons, and a plain refusal beyond that rather than
  a guessed number.
- Refusals: an unknown series, an alkene or alkyne with one carbon, a formula with an element the tool does
  not handle, a compound with no carbon and a carbon count that is not a whole number all raise a clear
  message.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - the series data, the formulas and the combustion, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/organic.test.mjs` - the suite.

## License

MIT, Amer Karim.