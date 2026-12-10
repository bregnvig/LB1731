# Pipes & Directives, step 2

Start of exercise 2: the sidebar shows the distance to each playground, but when your location changes the list re-sorts and the distance badges keep their old text.

## Run it

```bash
npm install
npm start
```

Open `http://localhost:4200/` and allow location access. The edit button on a playground opens the edit dialog.

No location from the browser? The app uses Blågårds Plads and shows a **Location** switcher top left to pick another place.

## Build

`npx ng build` builds to `dist/pipes-and-directives`.
