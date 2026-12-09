# Pipes & directives: measured log

Re-run: each step is a scratch copy with the `node_modules` symlink, built with `npx ng build` and served statically from `dist/pipes-and-directives/browser`. The demo is built the same way and served with a fallback to `index.html`. CLI output comes from a scratch copy of step-1 (`npx ng g …`). Browser runs in Chromium (Playwright, headless, 1280x720). Unless the line says otherwise, geolocation is granted at Rådhuspladsen (55.6761, 12.5683), and "move" means `context.setGeolocation` to Østerbro (55.7215, 12.5786), the same as DevTools > Sensors > Location. Measured 2026-12-09, Angular CLI 22.2.4; the exercise 2, alternative implementation, exercise 3 and exercise 4 lines measured again 2026-12-10 with the pure pipe in step-3 to step-5. Format: claim | step/route | command or clicks | result.

## Pipes

- pipes-chaining `No description` / `NO DESCRIPTION` | step-1..5 `/` and `@angular/common` | read Tårnlegepladsen's row in the sidebar; in node (`import '@angular/compiler'`, then `new UpperCasePipe()`), chain it with the step-5 `defaultDescription` body (`value || 'No description'`) for `''`, `null` and `undefined` | sidebar `No description`. `| defaultDescription | uppercase` gives `NO DESCRIPTION`; `| uppercase | defaultDescription` gives `No description` for all three
- pipes-chaining notes, seven without description | step-1..5 `src/assets/copenhagen.json` (same md5 in every step) | count entries whose `description` is missing, null or blank | 7 of 133, all `"description": null`: Tårnlegepladsen, ByOasen i De Gamles By, Legepladsen i Mimersparken, Legepladsen på Ålekistevej, Legepladsen i Husum Bypark, legepladsen på Møntmestervej, Legepladsen i Kornblomstparken
- pipe-requirements CLI output | copy of step-1 (angular.json `schematics` sets `skipTests: true`) | `npx ng g p pipe/distance` | `CREATE src/app/pipe/distance.pipe.ts (220 bytes)`, no UPDATE line, no `.spec.ts`. Generated file: `@Pipe({ name: 'distance', })`, `transform(value: unknown, ...args: unknown[]): unknown { return null; }`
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
- exercise-1 2/2 CLI command | copy of step-1 | `npx ng g p pipe/distance` | as above, no `.spec.ts`; the CLI does not touch `pipe/index.ts`
- NG8004 without the import | copy of step-2 with `DistancePipe,` removed from the sidebar's `imports` | `npx ng build` | `NG8004: No pipe found with name 'distance'.`
- 133 rows | step-2 `/` | count `aside .list-group-item-action` | 133
- screenshot `slides/images/sidebar-distance-badges.jpg` | step-2 `/` | clip x 700, y 14, 566x200, JPEG 85 | first rows `553m`, `711m`
- denied location falls back | step-2 `/` | no geolocation permission | console `No geolocation, using Blågårds Plads as location`; 133 rows, top `Legepladsen i Wesselsgade` `97m` (= distance from Blågårds Plads)

## But what if you change location? / Exercise 2: impure pipe, bonus pure pipe

- screenshots `but-what-if-you-change-location-1.png` / `-2.png` | Chrome DevTools, not the app | kept: they show **More tools > Sensors** and the Sensors **Location** dropdown, the clicks the notes ask for; no numbers in them
- step-2 re-sorts, badges stale | step-2 `/` | move | top row becomes `Legepladsen i Musholmgade`, badge still `3964m`, real distance 1130m; 133 of 133 badges differ from the real distance
- exercise 2, `pure: false` updates the badges | copy of step-2 with only `pure: false,` added to the `@Pipe` decorator | `npx ng build`, then move (the slide's 55.7215, 12.5786) | build OK, no warnings; at Rådhuspladsen top row `Legepladsen i Ørstedsparken ved Nørre Farimagsgade` `553m`, 0 of 133 badges wrong; after the move top row `Legepladsen i Musholmgade` `1130m`, 0 of 133 badges wrong; 0 console errors or warnings
- exercise 2 bonus, pure pipe with the location as argument | step-3 `/` (`distance.pipe.ts` without `pure: false`, `transform(value: Coordinate, location: Coordinate | undefined)`; sidebar `{{playground.position | distance : location()}}`) | `npx ng build`, then move | build OK, no warnings; at Rådhuspladsen top row `Legepladsen i Ørstedsparken ved Nørre Farimagsgade` `553m`, 0 of 133 badges wrong; after the move top row `Legepladsen i Musholmgade` `1130m`, 0 of 133 badges wrong; 0 console errors or warnings
- the step diff is the exercise | `diff -r step-2/src step-3/src` | read the output | `pipe/distance.pipe.ts` (no `#location` field, second parameter `location`) and one line in `sidebar/sidebar.component.html` (`| distance : location()`)

## Alternative implementation

- pure pipe with the location as argument compiles and updates | step-3 `/` itself: its `distance.pipe.ts` has the slide's tokens and its sidebar has the slide's template line (the exercise 2 bonus line above is the same run) | `npx ng build`, then move | build OK; at Rådhuspladsen top badge `553m`; after the move top row `Legepladsen i Musholmgade` `1130m`, 0 of 133 badges wrong

## Attribute directives

- an-attribute-directive CLI output | copy of step-1 | `npx ng g d shared/directive/expand` | `CREATE src/app/shared/directive/expand.directive.ts (121 bytes)`, no UPDATE line, no `.spec.ts`; generated `@Directive({ selector: '[loopExpand]', })`, empty class
- `element.style { transition: 0.2s; }` | demo `/directives/attribute/select-all` | fresh page, read the input's `style` attribute | `transition: 0.2s;`
- grows by 160, shrinks back | demo `/directives/attribute/select-all` | click in **Some text**, then click outside | width 152px → 312px (style `transition: 0.2s; width: 312px;`), all 12 characters selected after typing `Byggepladsen`, `hasFocus` reads `true`; after blur 152px

## Exercise 3: SelectAllTextDirective, bonus FocusDirective

- exercise-3 CLI | copy of step-1 | `npx ng g d directive/selectAllText` | `CREATE src/app/directive/select-all-text.directive.ts (135 bytes)`, no `.spec.ts`; generated `selector: '[loopSelectAllText]'`
- bonus CLI | copy of step-1 | `npx ng g d directive/focus` | `CREATE src/app/directive/focus.directive.ts (119 bytes)`, no `.spec.ts`; generated `selector: '[loopFocus]'`
- select all on focus | step-4 and step-5 `/` | edit (step-5: **Admin** first) Legepladsen i Ørstedsparken ved Nørre Farimagsgade, click Address description, then Name | Name selection 0 to 50 of 50 (step-1 without the directive: 30 to 30, a caret)
- 7 of 133 without description | step-4 `src/assets/copenhagen.json` | count entries without `description` | 7 of 133, among them Tårnlegepladsen (see the pipes-chaining line for the list)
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
- denied location falls back | step-1, -4, -5 `/` | no geolocation permission | console warning `No geolocation, using Blågårds Plads as location`; 133 rows, top `Legepladsen i Wesselsgade` (`97m` in step-4/5, `[object Object]` in step-1)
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
- screenshot `slides/images/sidebar-admin-edit.jpg` | step-5 `/` | **Admin**, clip x 900, y 14, 366x260, JPEG 85 | first three rows with edit buttons
