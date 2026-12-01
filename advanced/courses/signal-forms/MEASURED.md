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
- same results with the custom control | step-4 `/` | the clicks above | empty name: `ng-invalid`, OK disabled; descriptions empty: OK disabled; taken name: OK disabled, name input stays `ng-valid` (error on the dialog's form, not the control's)
- validateHttp GETs | step-3 `/` | count requests to `assets/copenhagen.json`: load, open the first playground, type 5 characters, empty the name, type 1 | 1 after load (the list), 2 after open, still 2 after 5 keystrokes, 3 after empty + type

## Exercise 3: FormValueControl

- 87 -> 40 lines | `courses/reactive-forms/step-4` vs `courses/signal-forms/step-4` | `wc -l src/app/edit-playground-control/edit-playground-control.component.ts` | 87 vs 40
- 7 -> 2 things to wire | same two files | count | reactive: writeValue, registerOnChange, registerOnTouched, setDisabledState, validate + NG_VALUE_ACCESSOR, NG_VALIDATORS providers = 7; signal: `value = model.required()`, `touch = output()` = 2
- dialog, for reference | `courses/reactive-forms/step-3` vs `courses/signal-forms/step-3` | `wc -l src/app/edit-playground-modal/edit-playground-modal.component.ts` | 66 vs 51 (not on a slide)
- console log per change | step-4 `/` | open, edit, OK | one `{name, description, addressDescription}` line per change from the effect, then `Saving {id: legeplads.9, …}`
- trap: input() instead of model() | trap copy of step-4, `value = input.required<PlaygroundForm>()` | `npx ng build` | TS2416 `Property 'value' in type 'EditPlaygroundControlComponent' is not assignable to the same property in base type 'FormValueControl<Required<Pick<Playground, "name" | "description" | "addressDescription">>>'`, TS2345 `InputSignal<…>` not assignable to `WritableSignal<…>`, NG8008
- trap: no apply() in the dialog | trap copy of step-4, `apply(p, playgroundSchema)` removed | empty Name, focus Description | name input `ng-invalid`, OK enabled (step-4: OK disabled)
- generator output | copy of step-3 | `npx ng g c edit-playground-control -t -s` | creates `edit-playground-control.component.ts` (+ `.spec.ts` unless `--skip-tests`), no `changeDetection` (OnPush is the default)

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
- control checks the zip | `/signal-forms/custom-controls` | home zip 12, tab out | home control class `ng-invalid ng-dirty ng-touched`, errors `[ { "kind": "zip" }, { "kind": "required" } ]`; console model `homeAddress.zip` is `"12"` (2026-12-01)
- zip fixed | `/signal-forms/custom-controls` | home zip 2100, tab out | errors `[ { "kind": "required" } ]`
- parent rules the home street, not the work street | `/signal-forms/custom-controls` | empty work street, tab out; type home street "Vesterbrogade", tab out; empty it, tab out | work control `ng-valid ng-touched ng-dirty`, no error; home `ng-valid`; home `ng-invalid` with `[ { "kind": "required" } ]` (2026-12-01)
- disabled control | `/signal-forms/custom-controls` | tick Is company | 5 home inputs disabled, home control `ng-untouched ng-pristine ng-valid`; console logs `isCompany: true` with homeAddress still in the model
- signal control in reactive form | `/signal-forms/interop` | reactive zip 12, tab out; zip 2100, tab out | control `ng-dirty ng-invalid ng-touched`, `reactive.controls.home.errors` `{ zip: { kind: 'zip' } }`, status INVALID; then `ng-valid`, errors null (2026-12-01)
- signal control with ngModel | `/signal-forms/interop` | template-driven zip 12, tab out; zip 2100, tab out | control `ng-touched ng-dirty ng-invalid`, `NgForm` INVALID `{ zip: { kind: 'zip' } }`, console `ngModel` zip `12`; then `ng-valid`, NgModel VALID (2026-12-01)
- trap: model.required() | demo, `value = model.required<Address>()` with `formControlName` | `npx ng build` | NG8008 "Required input 'value' from component AddressControlComponent must be specified" (2026-12-01)
- trap: ngModel writes null | `/signal-forms/interop`, `format: a => a` | load the page | control `value()` logs `{…}`, then `null`, then `{…}`; `TypeError: this.field(...) is not a function`; gone with `?? emptyAddress` (2026-12-01)

## Immutability of the model (speaker notes of "The model is a signal")

- new object per change | demo `/signal-forms/validators` | keep `ng.getComponent(...).model()`, type Name "Ada", compare | new root (`!==`), `zipAndCity` same object (`===`), old root's name still `""`
- nested change | demo `/signal-forms/validators` | same, type City "Valby" | new root and new `zipAndCity`, old `zipAndCity.city` still `""`
- arrays | demo `/signal-forms/form-array` | keep `model()`, edit row 0 | new root and new `emailAddresses` array, old array's item 0 unchanged
