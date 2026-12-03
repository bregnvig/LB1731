# Signal forms, step 4

Solution to exercise 3, start of exercise 4: the edit dialog has a fourth input, the position, typed as `lat, lng`. It is `PositionControlComponent`, a `FormValueControl<Coordinate>` with one input and `transformedValue()`: a bad text gives a `position` error on the dialog's field and leaves the model alone.

## Run it

```bash
npm install
npm start
```

Open `http://localhost:4200/` and allow location access. The edit button on a playground opens the edit dialog.

## Build

`npx ng build` builds to `dist/signal-forms`.
