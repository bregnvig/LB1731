# Pipes & Directives, step 1

Start of exercise 1: the sidebar lists the playgrounds, but shows no distances. Every badge reads `[object Object]` until the `DistancePipe` exists. The `HumanizeDistancePipe` that adds the unit is ready in `src/app/pipe`.

## Run it

```bash
npm install
npm start
```

Open `http://localhost:4200/` and allow location access. The edit button on a playground opens the edit dialog.

## Build

`npx ng build` builds to `dist/pipes-and-directives`.
