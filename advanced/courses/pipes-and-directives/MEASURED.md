# Pipes & directives: measured log

Re-run: each step is a scratch copy with the `node_modules` symlink, built with `npx ng build` and served statically from `dist/pipes-and-directives/browser`. The demo is built the same way and served with a fallback to `index.html`. CLI output comes from a scratch copy of step-1 (`npx ng g …`). Browser runs in Chromium (Playwright, headless, 1280x720). Unless the line says otherwise, geolocation is granted at Rådhuspladsen (55.6761, 12.5683), and "move" means `context.setGeolocation` to Østerbro (55.7215, 12.5786), the same as DevTools > Sensors > Location. Lines marked path (b) run without the geolocation permission and drive the app's own **Location** switcher instead (script: `measure.mjs` with `pick:<place>` actions). Measured 2026-12-09, Angular CLI 22.2.4; the pipes-chaining, exercise 1, exercise 2, debrief, exercise 3 and exercise 4 lines measured again 2026-12-10 with `DistancePipe` returning a number, chained with `humanizeDistance` (step-2 to step-5). The exercise 2 counts come from scratch copies built with `npx ng build --configuration development`, the build `npm start` serves. Format: claim | step/route | command or clicks | result.

## Pipes

- pipes-chaining `553` / `553 m` | copy of step-2 with `| humanizeDistance` and its import removed, then step-2 `/` | read the top row's badge (Legepladsen i Ørstedsparken ved Nørre Farimagsgade) | `{{playground.position | distance}}` renders `553`; `{{playground.position | distance | humanizeDistance}}` renders `553 m`
- pipes-chaining notes, `Go get a cab` above 2000 | step-2 `/` | read all 133 badges | 30 badges with a distance (`553 m` to under 2000), 103 `Go get a cab`
- pipe-requirements CLI output | copy of step-1 (angular.json `schematics` sets `skipTests: true`) | `npx ng g p pipe/distance` | `CREATE src/app/pipe/distance.pipe.ts (220 bytes)`, no UPDATE line, no `.spec.ts`. Generated file: `@Pipe({ name: 'distance', })`, `transform(value: unknown, ...args: unknown[]): unknown { return null; }`
- pipes-parameters `'+0100'` | `advanced/node_modules/@angular/common` 22.2.3, no browser | from `advanced/`: `node --input-type=module -e` that imports `@angular/compiler`, then `formatDate(new Date('2022-01-04T08:39:44+01:00'), 'dd-MM-yyyy', 'en-US', '+0100')` (what `today | date: 'dd-MM-yyyy' : '+0100'` calls), machine in Europe/Copenhagen | `04-01-2022`, and `04-01-2022` without the timezone argument too
- async is impure | `node_modules/@angular/common/fesm2022/_common_module-chunk.mjs` | read the `AsyncPipe` metadata | `name: 'async', pure: false`
- json demo | demo `/pipes/json` | read the panel, type an email, click **Remember me** | `{}`, then `"email": "ada@example.dk"`, then `"rememberMe": true` in the JSON
- keyvalue demo | demo `/pipes/keyvalue` | read the keys | My object `A, B`; My map `A, B, C`
- my-first demo | demo `/pipes/my-first` | type `Byggepladsen`, then click **KeyValue** | output `My first Byggepladsen`; console `Pure Byggepladsen`, then `Pure pipe destroyed`
- my-first-impure demo | demo `/pipes/my-first-impure` | clear the log, 5 mouse moves over **Mouse here🐁**; then type in the field | moves: 5 `Impure pipe`, 5 `In a method`, 0 `Pure`; typing: `Pure …` logs too
- built-in attribute demo | demo `/directives/attribute/built-in` | wait 5.5 s | state `red` → `yellow`
- built-in [class.] demo | demo `/directives/attribute/built-in-class-dot` | read the lights | red `light red active`, green `opacity: 0.2;`
- async demo, two logs per second | demo `/pipes/async` | open, wait 3.2 s, read the console | 8 `HH:mm:ss` lines, each second twice
- async demo, logging stops | demo `/pipes/async` | click **KeyValue**, wait 2 s | 0 lines
- async demo, shareReplay | demo copy with `shareReplay({ bufferSize: 1, refCount: true })` uncommented and added to the `rxjs/operators` import | open `/pipes/async`, wait 3.2 s | 4 lines, one per second

## Exercise 1: DistancePipe

- screenshot `slides/images/app-step-1.jpg` (getting started) | step-1 `/` | wait for the list and the map tiles, clip x 0, y 0, 1280x549, JPEG 85 | 133 rows, every badge reads `[object Object]` (step-1 prints `{{playground.position}}` until the pipe exists), Anonymous/Admin radios top left
- exercise-1 "Create the Distance pipe" CLI command | copy of step-1 | `npx ng g p pipe/distance` | as above, no `.spec.ts`; the CLI does not touch `pipe/index.ts`
- NG8004 without the import | copy of step-2 with `DistancePipe,` removed from the sidebar's `imports` | `npx ng build` | `NG8004: No pipe found with name 'distance'.`
- 133 rows | step-2 `/` | count `aside .list-group-item-action` | 133
- "Use the Distance pipe" bare numbers, screenshot `slides/images/sidebar-distance-numbers.jpg` | copy of step-2 with `| humanizeDistance` and its import removed (the state after slide "Use the Distance pipe") | clip x 700, y 14, 566x200, JPEG 85 | first rows `553`, `711`; third row `729`
- chain step, screenshot `slides/images/sidebar-distance-badges.jpg` | step-2 `/` | clip x 700, y 14, 566x200, JPEG 85 | first rows `553 m`, `711 m`; third row `729 m`; 103 of 133 badges `Go get a cab`
- NG8004 without the HumanizeDistancePipe import | copy of step-2 with `HumanizeDistancePipe,` removed from the sidebar's `imports` | `npx ng build` | `NG8004: No pipe found with name 'humanizeDistance'.`
- every badge `Go get a cab` far away | step-2 `/` | geolocation Aarhus (56.1572, 10.2107) | 133 of 133 badges `Go get a cab`
- denied location falls back | step-2 `/` | no geolocation permission | console `No geolocation, using Blågårds Plads as location`; 133 rows, top `Legepladsen i Wesselsgade` `97 m` (= distance from Blågårds Plads)

## But what if you change location? / Exercise 2: stale, impure, count, pure again

- screenshots `but-what-if-you-change-location-1.png` / `-2.png` | Chrome DevTools, not the app | kept: they show **More tools > Sensors** and the Sensors **Location** dropdown, the clicks the notes ask for; no numbers in them
- step 1, step-2 re-sorts, badges stale | step-2 `/` | move | top row becomes `Legepladsen i Musholmgade`, badge still `Go get a cab` (3964 m from Rådhuspladsen), real distance 1130 m; 133 of 133 badges keep the text they had before the move
- step 2, `pure: false` updates the badges | copy of step-2 with only `pure: false,` added to the `@Pipe` decorator | build, then move (the slide's 55.7215, 12.5786), then move back | no warnings; at Rådhuspladsen top row `Legepladsen i Ørstedsparken ved Nørre Farimagsgade` `553 m`; after the move top rows `Legepladsen i Musholmgade` `1130 m`, `Legepladsen i Kildevældsparken` `1176 m`, `Legepladsen i Svendborggade` `1355 m`, 9 badges with a distance and 124 `Go get a cab`; after the move back top row `553 m` again; 0 console errors or warnings
- step 3, calls for one click, impure | the same copy with `console.log('DistancePipe');` as the first line of `transform` | reload at Rådhuspladsen, then count the `DistancePipe` console lines for one click on a playground row, three rows in turn | 133 per click, three times; a click on **Admin** gives 0 and a click on **Anonymous** gives 0; the move gives 133
- step 4, calls for one click, pure | copy of step-3 with the same `console.log` line | same clicks | 0 per click, three times; **Admin** 0, **Anonymous** 0; the move gives 133
- step 4, pure pipe with the location as argument | step-3 `/` (`distance.pipe.ts` without `pure: false`, `transform(value: Coordinate, location: Coordinate | undefined)`; sidebar `{{playground.position | distance : location() | humanizeDistance}}`) | `npx ng build`, then move, then move back | build OK, no warnings; at Rådhuspladsen top row `553 m`; after the move top rows `1130 m`, `1176 m`, `1355 m` and 124 `Go get a cab`, as in the `pure: false` copy; after the move back `553 m`; 0 console errors or warnings
- the step diff is the exercise | `diff -r step-2/src step-3/src` | read the output | `pipe/distance.pipe.ts` (no `#location` field, second parameter `location`) and one line in `sidebar/sidebar.component.html` (`| distance : location() | humanizeDistance`)
- path (a), location shared: no switcher | step-2, step-3, step-5, the `pure: false` copy and both `console.log` copies, measured again 2026-12-10 with the switcher code in place | geolocation granted at Rådhuspladsen, move, move back; count `loop-location-switcher select` | 0 `select` in the DOM before and after the move; every number in the lines above came out the same (step-2 `553 m`, then `Legepladsen i Musholmgade` `Go get a cab`, 133 of 133 stale; `pure: false` copy and step-3 `1130 m`, `1176 m`, `1355 m`, back `553 m`; one click 133 and 0; the move 133 in both)
- path (b), no location shared: switcher, see-it-stale ℹ️ line and notes | step-2 `/` | context without geolocation permission (headless Chromium denies it); read the top row; pick **Østerbro** in the **Location** `select`; then **Rådhuspladsen**, then **Blågårds Plads** | console warning `No geolocation, using Blågårds Plads as location`; switcher in the DOM with options Rådhuspladsen, Østerbro, Blågårds Plads and Blågårds Plads selected; top row `Legepladsen i Wesselsgade` `97 m`; after Østerbro top row `Legepladsen i Musholmgade`, badge still `Go get a cab` (its text from Blågårds Plads; real distance 1130 m), 133 of 133 badges keep their text; the same after Rådhuspladsen and back at Blågårds Plads (`97 m` on top again)
- path (b), `pure: false` notes | the `pure: false` copy | same context; pick **Østerbro**, **Rådhuspladsen**, **Blågårds Plads** | `1130 m`, `1176 m`, `1355 m` and 124 `Go get a cab`; then `553 m`; then `Legepladsen i Wesselsgade` `97 m`
- path (b), pure-again notes | step-3 `/` | same context and picks | the same three results as the `pure: false` copy; step-4 and step-5 give `1130 m` after Østerbro too
- path (b), counts | both `console.log` copies (development build) | same context; one click on a playground row, three rows in turn; **Admin**; **Anonymous**; pick **Østerbro**; pick **Blågårds Plads** | `pure: false` copy: 133 per click, 0, 0, 133 per pick. step-3 copy: 0 per click, 0, 0, 133 per pick. The same as path (a)
- screenshot of the switcher, not on a slide | step-2 `/` | path (b) after picking Østerbro, 1280x720 | the **Location** `select` sits under the **Anonymous**/**Admin** radios top left; it does not overlap the zoom buttons, the sidebar or the radios
- not measured | Chrome DevTools itself | the Sensors panel and the console's repeat counter in front of grouped identical lines cannot be driven headless; the counts above are console messages counted by Playwright

## Debrief: What we measured / Pass it as an argument

- 133 and 0 | the two count lines above | one click on a playground | `pure: false` 133 calls, pure with the location argument 0 calls; the move gives 133 in both
- `HumanizeDistancePipe` never went stale | copy of step-2 with `pure: false` | move | Legepladsen i Musholmgade goes from `Go get a cab` to `1130 m`, Legepladsen i Ørstedsparken ved Nørre Farimagsgade from `553 m` to `Go get a cab`, with `HumanizeDistancePipe` pure and unchanged
- snippet compiles and updates | step-3 `/` itself: its `distance.pipe.ts` has the slide's tokens and its sidebar has the slide's template line (the step 4 line above is the same run)
- AsyncPipe is impure | see the `async is impure` line under Pipes

## Attribute directives

- an-attribute-directive CLI output | copy of step-1 | `npx ng g d shared/directive/expand` | `CREATE src/app/shared/directive/expand.directive.ts (121 bytes)`, no UPDATE line, no `.spec.ts`; generated `@Directive({ selector: '[loopExpand]', })`, empty class
- `element.style { transition: 0.2s; }` | demo `/directives/attribute/select-all` | fresh page, read the input's `style` attribute | `transition: 0.2s;`
- grows by 160, shrinks back | demo `/directives/attribute/select-all` | click in **Some text**, then click outside | width 152px → 312px (style `transition: 0.2s; width: 312px;`), all 12 characters selected after typing `Byggepladsen`, `hasFocus` reads `true`; after blur 152px

## Exercise 3: SelectAllTextDirective, bonus FocusDirective

- exercise-3 CLI | copy of step-1 | `npx ng g d directive/selectAllText` | `CREATE src/app/directive/select-all-text.directive.ts (135 bytes)`, no `.spec.ts`; generated `selector: '[loopSelectAllText]'`
- bonus CLI | copy of step-1 | `npx ng g d directive/focus` | `CREATE src/app/directive/focus.directive.ts (119 bytes)`, no `.spec.ts`; generated `selector: '[loopFocus]'`
- select all on focus | step-4 and step-5 `/` | edit (step-5: **Admin** first) Legepladsen i Ørstedsparken ved Nørre Farimagsgade, click Address description, then Name | Name selection 0 to 50 of 50 (step-1 without the directive: 30 to 30, a caret)
- 7 of 133 without description | step-4 `src/assets/copenhagen.json` | count entries whose `description` is missing, null or blank | 7 of 133, all `"description": null`: Tårnlegepladsen, ByOasen i De Gamles By, Legepladsen i Mimersparken, Legepladsen på Ålekistevej, Legepladsen i Husum Bypark, legepladsen på Møntmestervej, Legepladsen i Kornblomstparken
- focus on empty description | step-4 and step-5 `/` | edit (step-5: **Admin** first) Tårnlegepladsen | `document.activeElement` is `input#description`, values `Tårnlegepladsen`, '', `Frederik V's Vej 4` (step-1: the header X button)
- no focus with a description | step-4 and step-5 `/` | edit (step-5: **Admin** first) Legepladsen i Ørstedsparken ved Nørre Farimagsgade | no input focused; `document.activeElement` is the header X `button.btn-close`, ng-bootstrap's default

## Edit modal (signal forms), every step

Same run for step-1, step-4 and step-5 (`/`, Playwright 1.65.2), steps 2 and 3 have the same modal files (`diff -r` shows no modal changes).

- modal opens with title and values | step-1, -4, -5 `/` | edit (step-5: **Admin** first, then 133 rows get an edit button) Legepladsen i Ørstedsparken ved Nørre Farimagsgade | title `Legepladsen i Ørstedsparken ved Nørre Farimagsgade`; inputs `Legepladsen i Ørstedsparken ved Nørre Farimagsgade`, `Kombineret klassisk og elektronisk legeplads.`, `Nørre Farimagsgade 2`; OK enabled
- Name required | step-1, -4, -5 `/` | same modal, clear Name; type it back | OK disabled; enabled again
- description or address description | step-1, -4, -5 `/` | clear Description and Address description; type `Gynger` in Description; clear it and type `Nørre Farimagsgade 2` in Address description | OK disabled; enabled; enabled
- OK saves | step-1, -4, -5 `/` | Name `Testnavn` (Description '', Address description filled), click **OK** | modal closes; sidebar has a `Testnavn` row and no `Legepladsen i Ørstedsparken ved Nørre Farimagsgade` row; its description reads `No description`
- Close and X do not save | step-1, -4, -5 `/` | edit `Testnavn`, type `Skal ikke gemmes` in Name, click **Close**; repeat with the header X (`aria-label="Close"`) | modal closes both times; 0 `Skal ikke gemmes` rows, `Testnavn` row still there
- `No description` in the sidebar | step-1, -4, -5 `/` | read Tårnlegepladsen's row | `No description`
- `Finding your location` | step-1, -4, -5 `/` | init script delays every `watchPosition` callback by 2 s; read the sidebar at 0.8 s | `Finding your location`; 133 rows once the location arrives
- denied location falls back | step-1, -4, -5 `/` | no geolocation permission | console warning `No geolocation, using Blågårds Plads as location`; 133 rows, top `Legepladsen i Wesselsgade` (`97 m` in step-4/5, `[object Object]` in step-1)
- denied location shows the switcher (getting started notes, step READMEs) | step-1, -4, -5 `/` | no geolocation permission; pick **Østerbro** | switcher in the DOM, Blågårds Plads selected; after the pick the top row is `Legepladsen i Musholmgade` in all three; with geolocation granted (step-1 at HEAD with the switcher files, step-5) there is no `select` in the DOM
- no console errors | step-1, -4, -5 `/` | whole run above | 0 errors, 0 warnings with location granted

## Structural directives

- how-to-create CLI output | copy of step-1 | `npx ng g d directive/is-in-role` | `CREATE src/app/directive/is-in-role.directive.ts (125 bytes)`, no UPDATE line, no `.spec.ts`; generated `@Directive({ selector: '[loopIsInRole]', })`, empty class
- @if demo | demo `/directives/structural/ng-if` | click **Make it blue** | stage boxes `box red` → `box blue`, one box at a time
- @for demo | demo `/directives/structural/ng-for` | Toggle the first row, type `hello`, click **Lets simulate new backend call...**; switch to **track card** and repeat | 2500 rows. `track card.orderNo`: text `hello` kept, card open. `track card`: text '', card closed
- @switch demo | demo `/directives/structural/ng-switch` | read the tile at load and 1.3 s later | `?` then `1`
- is-in-role demo | demo `/directives/structural/is-in-role` | Anonymous, then **User**, then **Admin** | Anonymous: anonymous line `My role is anonymous` + `I wish I was an admin😭`. User: anonymous line `My role is user`, user line, else template. Admin: three role lines, no else template

## Exercise 4: IsInRoleDirective

- every row has an edit button before the exercise | step-4 `/` | count rows with an edit button, no role picked | 133 of 133
- OnPush sidebar still follows the role | step-5 `/` (sidebar has no `changeDetection`, so OnPush) | count rows with an edit button; click **Admin**; click **Anonymous** | 0 → 133 → 0
- screenshot `slides/images/sidebar-admin-edit.jpg` | step-5 `/` | **Admin**, clip x 900, y 14, 366x260, JPEG 85 | first three rows with edit buttons, badges `553 m`, `711 m`, `729 m`
