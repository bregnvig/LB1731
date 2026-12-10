# Pipes & Directives, step 5

Solution of exercise 4: only **Admin** sees the edit buttons.

## Run it

```bash
npm install
npm start
```

Open `http://localhost:4200/` and allow location access. Pick **Admin** to get the edit button on a playground; it opens the edit dialog.

No location from the browser? The app uses Blågårds Plads and shows a **Location** switcher top left to pick another place.

## Build

`npx ng build` builds to `dist/pipes-and-directives`.
