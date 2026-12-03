# Signal forms, step 5

Solution to exercise 4: the dialog's name and two descriptions are `PlaygroundFieldsComponent`, a sub-form that takes the dialog's `FieldTree<PlaygroundForm>` as `fields`. Its rules, a name and a description or an address description, are the exported `playgroundSchema`, which the dialog `apply()`s. The dialog keeps the position control, `required(p.position)` and the async name rule. One form: a taken name still turns the name input red.

## Run it

```bash
npm install
npm start
```

Open `http://localhost:4200/` and allow location access. The edit button on a playground opens the edit dialog.

## Build

`npx ng build` builds to `dist/signal-forms`.
