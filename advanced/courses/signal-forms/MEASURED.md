# Signal forms: measured log

Re-run: each step with `npm start` (or `npx ng serve --port <port> --no-hmr`) and `npx ng build`, the demo with `npm start` in `demo/`. Browser runs in Chromium (system `/usr/bin/chromium` driven by Playwright, headless, 1280x720, geolocation granted at 55.6761, 12.5683). "Trap copy" = a throwaway copy of the step with only the edit named, deleted afterwards. Measured 2026-11-30, Angular 22.2.3 (`@angular/forms/signals` is `@publicApi 22.0`). Format: claim | step/route | command or clicks | result.

## Exercise 1: form() and [formField]

- dialog empty before the exercise | step-1 `/` | click the edit button of the first playground | Name, Description, Address description all '', OK enabled and does nothing (screenshot `slides/images/app-step-1-modal.jpg`)
- dialog filled and saved | step-2 `/` | open the first playground (Legepladsen i Ørstedsparken ved Nørre Farimagsgade), set Name to Testlegeplads, OK | inputs show the playground; list shows Testlegeplads; console `Saving {id: legeplads.9, name: Testlegeplads, …, position: Object}`
- trap: FormField not imported | trap copy of step-2, `imports: [FormField]` removed | `npx ng build` | NG8002 `Can't bind to 'formField' since it isn't a known property of 'input'`, 3 times
- trap: #model.set(playground) | trap copy of step-2, `initialize(playground: Playground) { this.title = playground.name; this.#model.set(playground); }` | `npx ng build` | TS2345 `Argument of type 'Playground' is not assignable to parameter of type 'Required<Pick<Playground, "name" | "description" | "addressDescription">>'`, `Types of property 'description' are incompatible`
- trap: optional fields in the model | trap copy of step-2, `signal<Partial<PlaygroundForm>>({})` | `npx ng build` | TS2322 `Type 'MaybeFieldTree<string | undefined, string, "writable">' is not assignable to type 'Field<string, string | number>'`, 3 times
- 7 of 133 playgrounds have no description | step-1 `src/assets/copenhagen.json` | count entries without `description` | 7 of 133 (0 without addressDescription)
- typo, reactive | trap copy of `courses/reactive-forms/step-2`, `formControlName="nmae"` | `npx ng build`, then open the dialog | build OK; runtime `ERROR Error: Cannot find control with name: 'nmae'`
- typo, signal | trap copy of step-2, `[formField]="form.nmae"` | `npx ng build` | TS2339 `Property 'nmae' does not exist on type 'FieldTree<Required<Pick<Playground, "name" | "description" | "addressDescription">>, string | number, "writable">'`
- trap: form.invalid() | trap copy of step-3, `form.invalid()` in the template | `npx ng build` | TS2339 `Property 'invalid' does not exist on type 'FieldTree<Required<Pick<Playground, "name" | "description" | "addressDescription">>, string | number, "writable">'`

## Exercise 2: validation

- red border with NG_STATUS_CLASSES | step-3 `/` | open the first playground, empty Name, focus Description | name input class `form-control ng-dirty ng-invalid ng-touched`, 5 px red left border (styles.scss `input.ng-invalid.ng-touched`), OK disabled (screenshot `slides/images/modal-name-empty.jpg`)
- trap: no NG_STATUS_CLASSES | trap copy of step-3 without `provideSignalFormsConfig` | same clicks | class `form-control`, border rgb(220, 225, 231) (grey), OK disabled
- both descriptions empty | step-3 `/` | empty Description and Address description, focus Name | OK disabled; name, description, addressDescription inputs all `ng-valid` (root error, no input bound to the root)
- name of another playground | step-3 `/` | Name = "Legepladsen i Ørstedsparken ved Nørre Farimagsgade / Ahlefeldtsgade" (the second row) | OK disabled, name input `ng-invalid`; back to the original name: OK enabled
- trap: form().invalid without () | trap copy of step-3 | `npx ng build`; open a valid playground | warning NG8109 `invalid is a function and should be invoked: invalid()`; OK disabled on a valid form (step-3: enabled)
- trap: validateHttp without the title check | trap copy of step-3, `&& name !== this.title` removed | open the first playground | OK disabled and name `ng-untouched ng-pristine ng-invalid` before typing
- validateHttp GETs | step-3 `/` | count requests to `assets/copenhagen.json`: load, open the first playground, type 5 characters, empty the name, type 1 | 1 after load (the list), 2 after open, still 2 after 5 keystrokes, 3 after empty + type

## Exercise 3: FormValueControl

Measured 2026-12-03, step-4 served with `npx ng serve --port 4314 --no-hmr`.

- 6 -> 2 things to wire | definition | count | a ControlValueAccessor with validation: writeValue, registerOnChange, registerOnTouched, validate + NG_VALUE_ACCESSOR, NG_VALIDATORS providers = 6 (setDisabledState is optional, the position control has no disabled); signal: `value = model.required()`, `touch = output()` = 2
- dialog opens with the position | step-4 `/` | open the first playground | position input `55.68066374201941, 12.564772115608362`, `loop-position-control` class `ng-untouched ng-pristine ng-valid`, OK enabled
- bad text | step-4 `/` | position `55.68, abc`, focus Name | host `ng-pristine ng-invalid ng-touched`, OK disabled, input border-left `5px solid rgb(169, 68, 66)` (#a94442, from the control's `:host` style); no console line from the effect (the model keeps the old position)
- good text and save | step-4 `/` | position `55.6800, 12.5700`, focus Name, OK | host `ng-touched ng-dirty ng-valid`, OK enabled; one effect line with `position: {lat: 55.68, lng: 12.57}`; then `Saving {id: legeplads.9, …, position: {lat: 55.68, lng: 12.57}}`
- trap: input() instead of model() | trap copy of step-4, `value = input.required<Coordinate>()` | `npx ng build` | TS2416 `Property 'value' in type 'PositionControlComponent' is not assignable to the same property in base type 'FormValueControl<Coordinate>'`, TS2345 `InputSignal<Coordinate>` not assignable to `ModelSignal<…>`, NG8008
- trap: no touch.emit() | trap copy of step-4, `(blur)="touch.emit()"` removed | position `55.68, abc`, focus Name | host `ng-untouched ng-pristine ng-invalid`, OK disabled, border-left `1px` (no red)
- trap: position left out of initialize() | trap copy of step-4, `this.#model.set({ name, description, addressDescription })` | `npx ng build` | TS2345 `Argument of type '{ name: string; description: string; addressDescription: string; }' is not assignable to parameter of type 'Required<Pick<Playground, "name" | "description" | "position" | "addressDescription">>'`
- generator output | copy of step-3 | `npx ng g c position-control -t -s --skip-tests` | creates `position-control.component.ts`, no `changeDetection` (OnPush is the default)

## Exercise 4: a sub-form

Measured 2026-12-03, step-5 served with `npx ng serve --port 4391 --no-hmr`, checked in headless Chromium 1280x720 with geolocation.

- 4 -> 2 rules written in the dialog | definition | count | step-4 dialog: `required(p.name)`, `required(p.position)`, `validate` (requiredOr), `validateHttp` = 4; step-5 dialog: `required(p.position)`, `validateHttp` = 2, plus `apply(p, playgroundSchema)`
- 31 -> 20 lines in the dialog template | step-4 vs step-5 | `wc -l edit-playground-modal.component.html` | 31, 20
- dialog opens | step-5 `/` | edit the first playground | focus on `#name` (ngbAutoFocus inside the sub-form still works), name `ng-untouched ng-valid`, OK enabled
- taken name | step-5 `/` | name = the second playground's name, Tab | `#name` `ng-invalid ng-touched`, border-left `5px rgb(169, 68, 66)`, OK disabled
- empty name | step-5 `/` | name empty, Tab | `#name` `ng-invalid ng-touched`, red border, OK disabled
- both descriptions empty | step-5 `/` | name `Ny legeplads`, description and address description empty, Tab | OK disabled, `#name` `ng-valid`, nothing red (requiredOr is on the root)
- warning: apply() forgotten | copy of step-5, `apply(p, playgroundSchema)` commented out | `npx ng build`, then the same clicks | build clean; empty name `ng-valid`, grey border, OK enabled; both descriptions empty, OK enabled; taken name still `ng-invalid`, red, OK disabled
- fields.name without () | copy of step-5 | `npx ng build` | TS2322 `Type 'string' is not assignable to type 'Field<any, string | number>'`
- sub-form bound with [formField] | copy of step-5, `[formField]="form"` on `loop-playground-fields` | `npx ng build` | NG8008 `Required input 'fields' from component PlaygroundFieldsComponent must be specified`
- PlaygroundForm not imported back | copy of step-5, `PlaygroundForm` dropped from the dialog's import | `npx ng build` | TS2552 `Cannot find name 'PlaygroundForm'. Did you mean 'Playground'?`
- generator output | copy of step-4 | `npx ng g c playground-fields -t -s --skip-tests` | creates `src/app/playground-fields/playground-fields.component.ts`, selector `loop-playground-fields`

## Demo (`demo/`, `/signal-forms/...`)

- top-5 | `/signal-forms/top-5` | type Name "Ada", E-mail "ada", focus Name | form valid false, touched true, dirty true; e-mail errors() `email`; e-mail class `form-control ng-invalid ng-dirty ng-touched`
- model.set vs reset | `/signal-forms/top-5` | fill "Set from code" with Grace / grace@navy.mil; model.set; then reset | after model.set: value Grace, touched true, dirty true; after reset: touched false, dirty false
- disabled keeps the value | `/signal-forms/top-5` | click Disable | e-mail input disabled; form().value() still `{ "name": "Grace", "email": "grace@navy.mil" }`
- arrays | `/signal-forms/form-array` | type "not-an-email", Enter | 2 rows, row 1 class `form-control ng-untouched ng-pristine ng-invalid`; console logs the array
- pattern before the lookup | `/signal-forms/validators` | Name Ada, zip 123, focus city | errors `[ { "kind": "pattern" } ]`, status INVALID, no request to zips.json
- pending | `/signal-forms/validators` | city København Ø, zip 2100 | 100 ms later: status PENDING; `ng.getComponent(...).form()` pending true, valid false, invalid false; after 1.5 s: VALID, valid true
- cross-field | `/signal-forms/validators` | zip 2100, city empty | zipAndCity error `[ { "kind": "required", "message": "city" } ]`
- unknown zip | `/signal-forms/validators` | zip 9999 | `[ { "kind": "nonExistingZip" } ]`
- the public zip API | `https://api.dataforsyningen.dk/postnumre/2100` | `curl` | 401 Unauthorized (why the demo uses `src/assets/signal-forms/zips.json`; `/reactive-forms/validators` still calls this URL)
- CPR format | `/signal-forms/custom-controls` | CPR `310290-1234`, tab out | `loop-cpr-control` class `ng-pristine ng-invalid ng-touched`, input box-shadow `rgb(229, 36, 59) 3px 0px 0px 0px inset`, errors `[ { "kind": "cpr" }, { "kind": "required" } ]`; console model `cpr` still `""` (2026-12-03)
- CPR fixed | `/signal-forms/custom-controls` | CPR `010190-1234`, tab out | host `ng-touched ng-dirty ng-valid`, no error; console model `cpr: "0101901234"`. `0101901234` without the dash: valid too. Emptied: `[ { "kind": "required" } ]` (2026-12-03)
- sub-form gets the parent's rules | `/signal-forms/custom-controls` | home zip `12`, tab out; focus the home street, tab out | zip input `form-control ng-dirty ng-invalid ng-touched`, home errors `[ { "kind": "required" }, { "kind": "pattern" } ]`; street input `ng-invalid ng-touched` (2026-12-03)
- same sub-form, different rules | `/signal-forms/custom-controls` | empty the work street, tab out; work zip `99`, tab out | work street `ng-valid ng-dirty ng-touched`; work zip `ng-invalid`, work errors `[ { "kind": "pattern" } ]` (2026-12-03)
- disabled | `/signal-forms/custom-controls` | tick Is company | CPR input disabled, 5 home inputs disabled, 0 work inputs; console logs `isCompany: true` with `cpr` and `homeAddress` still in the model (2026-12-03)
- the old address control: two forms | commit cacbe124 `/signal-forms/custom-controls` (`AddressControlComponent` with `form(this.address)` inside) | type home street "Vesterbrogade", tab out, empty it, tab out | host `ng-dirty ng-touched ng-invalid`, the street input itself `form-control ng-valid ng-dirty ng-touched`, no box-shadow: `required(p.homeAddress.street)` never reached the input (2026-12-03)
- signal control in reactive form | `/signal-forms/interop` | reactive CPR `12`, tab out | host `ng-pristine ng-invalid ng-touched`; `reactive.controls.cpr.errors` `{ cpr: { kind: 'cpr' } }`, status INVALID, value `{ cpr: '' }` (2026-12-03)
- signal control with ngModel | `/signal-forms/interop` | template-driven CPR `12`, tab out; then both `010190-1234` | host `ng-pristine ng-invalid ng-touched`; then both `ng-touched ng-dirty ng-valid`, errors null, console `formControlName 0101901234` and `ngModel 0101901234` (2026-12-03)
- trap: model.required() | demo, `value = model.required<string>()` in `CprControlComponent` | `npx ng build` | NG8008 "Required input 'value' from component CprControlComponent must be specified", twice (formControlName and ngModel) (2026-12-03)
- trap: ngModel writes null | `/signal-forms/interop`, `format: (cpr: string) => \`${cpr.slice(0, 6)}-${cpr.slice(6)}\`` | load the page | `ERROR TypeError: Cannot read properties of null (reading 'slice')`; both inputs show `-`; gone with `cpr ? … : ''` (2026-12-03)

## Immutability of the model (speaker notes of "The model is a signal")

- new object per change | demo `/signal-forms/validators` | keep `ng.getComponent(...).model()`, type Name "Ada", compare | new root (`!==`), `zipAndCity` same object (`===`), old root's name still `""`
- nested change | demo `/signal-forms/validators` | same, type City "Valby" | new root and new `zipAndCity`, old `zipAndCity.city` still `""`
- arrays | demo `/signal-forms/form-array` | keep `model()`, edit row 0 | new root and new `emailAddresses` array, old array's item 0 unchanged

## Location blocked (notes of "Exercise 1 - Getting started")

- before: no fallback | master step-1 `/`, `npx ng serve --port 4481 --no-hmr` | fresh Chromium context with no geolocation permission, wait 6 s | three `ERROR GeolocationPositionError` in the console, map only, no playground list (2026-12-03)
- fallback | step-1 and step-5 `/`, `npx ng serve --port <port> --no-hmr` | same | console warning `No geolocation, using Blågårds Plads as location`; list loads, first "Legepladsen i Wesselsgade 97 m", "Legepladsen på Blågårds Plads 115 m" (2026-12-03)
