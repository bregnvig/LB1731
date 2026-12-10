# Angular Advanced - Course Description

A Lund&Bendsen course covering advanced Angular topics through hands-on exercises built around a playground-finder application (Copenhagen/Aarhus playgrounds with geolocation, maps, and filtering).

## Course Modules

### 1. RxJS (slides 3-59)

Reactive programming with RxJS in Angular. Covers why reactive paradigms matter for UI development, comparing imperative vs. reactive approaches side by side.

**Topics covered:**
- Reactive programming fundamentals (event-driven, async, data streams)
- Imperative vs. RxJS approach comparison
- **Creators:** combineLatest, forkJoin, zip, of, Subject, ReplaySubject, BehaviorSubject
- **Operators:** map, filter, share, shareReplay, higher-order observables (switchMap, mergeMap, exhaustMap, concatMap), first, debounceTime, startWith, withLatestFrom, distinctUntilChanged
- **Custom operators:** creating from scratch and composing from existing operators (truthy/falsy, shareLatest, retryWhenOnline, useCacheOnError)
- **Subscribe/unsubscribe strategies:** first(), firstValueFrom(), async pipe, takeUntilDestroyed(), @ngneat/until-destroy

**Exercises:**
1. **Sort playgrounds by location** (p18) - Use combineLatest with LocationService to sort playgrounds by distance; verify with browser DevTools Sensors tab
2. **Operators** (p36) - Make location distinct before emitting; auto-refresh playgrounds every 10 seconds using timer; assign markers$ observable with current location
3. **Custom operators** (p50) - Filter empty responses from PlaygroundService using filter operator; extract into a custom `withLength` operator using pipe(); place in `utils/rxjs-utils.ts`
4. **Unsubscribe strategy** (p58) - Choose and implement an unsubscribe strategy (async pipe recommended)
5. **Extra: Add a map marker** (p59) - Add a second marker for the currently selected playground using Subject, combineLatest, and startWith

---

### 2. Dependency Injection (slides 60-108)

Deep dive into Angular's DI system - how injectors, providers, and tokens work together.

**Topics covered:**
- DI concepts: injectors, providing, and injecting
- `inject()` function vs. constructor injection
- **5 ways to provide:** providedIn: 'root', providers array (useClass), overriding default implementation, useValue, useFactory
- Multi-providers
- **InjectionToken:** creating tokens, tokens with default implementations, configuring and overriding
- **Injector levels:** root, lazy route, route (v15+), component; injector hierarchy and resolution
- Injector destruction and DestroyRef for services
- **Resolution modifiers:** optional, skipSelf, self, host
- Built-in tokens: LOCALE_ID, APP_INITIALIZER / provideAppInitializer
- The Injector class for dynamic dependency resolution
- inject() function (v14+) vs. Injector class

**Exercises:**
1. **Create an Aarhus service** (p82) - Create `aarhus-playground.service.ts` by copying existing service; use environment files and a factory provider to select service based on location; run both `npm run copenhagen` and `npm run aarhus`
2. **Use an InjectionToken** (p88) - Replace the Aarhus service with a single PlaygroundService configured via a `PLAYGROUNDS_URL` InjectionToken; provide with useValue per environment
3. **Prefetch the playgrounds** (p101) - Add a provideAppInitializer to prefetch playgrounds; convert unicast observable to multicast using shareReplay

---

### 3. Components (slides 109-162)

Advanced component patterns in Angular's component-centric framework.

**Topics covered:**
- Component architecture recap: class, metadata, template
- **Lifecycle hooks:** OnInit (and rethinking it with inject()), OnDestroy, DestroyRef, OnChanges
- **Content projection:** ng-content, single slot vs. multi slot (with CSS selectors)
- **ViewChild & ViewChildren:** signal queries (v19+) and decorator-based (@ViewChild/@ViewChildren), by type and template reference variable, static vs. dynamic, QueryList
- **Dynamic components:** *ngComponentOutlet (with inputs), ViewContainerRef.createComponent (v20), ng-dynamic-component (3rd party)
- **Template outlets:** ngTemplateOutlet with context, creating reusable filter components
- **Change detection:** zone.js, running outside zone, ChangeDetectionStrategy.OnPush vs. Default/Eager, signals and OnPush
- Container/presentation component pattern

**Exercises:**
1. **Create a sidebar-list-item component** (p127-128) - Extract button from sidebar into new component; add input properties (playground, selected, location); use ng-content for content projection; wire up click listener for selection
2. **Create a component dynamically** (p145) - Replace loop-footer with ng-container and *ngComponentOutlet; pass component and inputs dynamically
3. **Speed up the application** (p161) - Identify components that can use ChangeDetectionStrategy.OnPush and apply it

---

### 4. Unit Testing

Test-driven development with Vitest on the playground app: a pure function, a signal service, an HTTP call and a component, plus a review of a weak generated spec.

**Topics covered:**
- Why unit tests; Roy Osherove's unit of work and its three outcomes: a return value (`filterPlaygrounds`), a state change (favorites), a third-party call (the Copenhagen GET)
- TDD red-green-refactor, and "never trust a test you didn't see fail"
- **Vitest** with `@angular/build:unit-test`: `describe`/`it`/`expect` imported from `vitest`, `npm test` in watch mode
- `@Service()` and `TestBed.inject`; testing a signal by reading it; test the public API, not private fields
- **Oracle review:** weak oracles (truthy, length, the function's own output) and the deletion question: "Would this test fail if the code were deleted?"
- **HTTP:** `provideHttpClientTesting`, `HttpTestingController`, `firstValueFrom` before `expectOne`, `flush`, `verify`
- **Components:** `setInput`, `await fixture.whenStable()`, `querySelector`, dispatching `input`, OnPush
- Next steps (named, not installed): Vitest browser mode, MSW, Stryker, vitest-axe, coverage

**Exercises:**
1. **Filter playgrounds with TDD** - Write `model/filter-playgrounds.spec.ts` first, then `filterPlaygrounds(playgrounds, query)`: `'christianshavn'` finds only Panterens Bastion, ignoring case; `'århus'` finds nothing and breaks a hardcoded answer; refactor
2. **FavoritesService** - TDD a `@Service()` with a `favoriteIds` signal and `toggle(id)`: toggling adds, toggling again removes, two toggles keep both. Then the oracle review: make `filterPlaygrounds` return its input, watch `filter-playgrounds.generated.spec.ts` stay green, rewrite it to assert the literal name
3. **Search over HTTP** - Add `PlaygroundService.search(query)` filtering the `assets/copenhagen.json` GET; test it with `HttpTestingController`; bonus: a 500 rejects
4. **PlaygroundSearchComponent** - The starter lists every playground; write a component spec that types `trampolin` and expects only Havnegade, see it red, call `filterPlaygrounds` in a `computed`, see it green; bonus: the `Ingen legepladser` empty state

---

### 5. Reactive Forms (slides 209-255)

Building type-safe, model-driven forms with validation and custom controls.

**Topics covered:**
- Reactive forms vs. template-driven forms (scalability, testability, type safety since v14)
- **Controls:** FormControl, FormGroup, FormArray, FormRecord; AbstractControl API (value, valid/invalid, valueChanges, reset, patchValue)
- FormBuilder (v13 vs. v14 type-safe syntax)
- Attaching controls to templates: formControl, formControlName, formGroup, formGroupName, formArrayName
- **Validation:** built-in validators (Validators class), custom validators (pure functions returning null or ValidationErrors), async custom validators (returning Observable), errors property, ng-invalid CSS class, statusChanges
- **Custom controls (ControlValueAccessor):** registerOnChange, writeValue, setDisabledState, registerOnTouched, providing with NG_VALUE_ACCESSOR and forwardRef
- Custom control validity: implementing Validator interface, providing with NG_VALIDATORS

**Exercises:**
1. **Edit a playground** (p227) - Create a form group with name, description & addressDescription controls using FormBuilder; attach to template; reset with playground value in ngOnInit; save with form content preserving position
2. **Add validation** (p233-235):
   - 2.1 **Built-in validation** - Add required validation to name control; disable OK button when form invalid
   - 2.2 **Custom validator** - Create validator ensuring either description or addressDescription is filled out (returns `{ requiredOr: [...] }`)
   - 2.3 **Async custom validator** - Create async validator checking playground name uniqueness via PlaygroundService
3. **Add a custom control** (p253-254) - Create `edit-playground-control` component implementing ControlValueAccessor; move form from modal into reusable control; wire up registerOnChange, writeValue, setDisabledState

---

### 6. Signal Forms

Reactive forms rebuilt on signals (`@angular/forms/signals`, stable since v22): the same edit-a-playground exercises as Reactive Forms, compared with them where it helps.

**Topics covered:**
- Reactive forms vs. signal forms: the value is a signal you own, rules in one schema, field state as signals, no `valueChanges`, no ControlValueAccessor
- **The model:** `signal()` + `form()`; `form.name` is a field, `form.name()` its state, `form()` the whole form; every field needs a value (no optional properties)
- Field state top 5: `value()`, `valid()`/`invalid()`, `touched()`/`dirty()`, `errors()`, `reset()`; `model.set()` vs `form().reset(value)`
- Binding with `[formField]` (a typo is a compile error); groups are objects, arrays are arrays (`@for`, `applyEach`)
- **Validation:** the schema function, built-ins (`required`, `email`, `pattern`, `min`, `max`), `validate()` returning `{ kind }` or `undefined`, cross-field on a parent path, `validateHttp`/`validateAsync` (run after the sync rules, `pending()`, `valid()` is not `!invalid()`)
- No `ng-invalid` classes by default: `provideSignalFormsConfig({ classes: NG_STATUS_CLASSES })`
- **Custom controls (FormValueControl):** one value, one input, no `form()` inside. `value = model()` replaces writeValue + registerOnChange, `disabled = input()` replaces setDisabledState, `touch = output()` replaces registerOnTouched; no providers. `transformedValue()` parses the text and reports a format error on the parent's field. A group of fields (an address) is a sub-form that takes the parent's `FieldTree` as an input; its rules travel as a `schema()` the parent `apply()`s

**Exercises:**
1. **Edit a playground** - A `model` signal of `PlaygroundForm` and `form()` in the edit dialog; `[formField]` on the three inputs; set the model from the playground in `ngOnInit` (missing descriptions become `''`); save with `{ ...this.playground, ...this.model() }`
2. **Add validation** - `required(p.name)`; disable OK on `form().invalid()`; turn on `NG_STATUS_CLASSES` for the red border; `validate()` that description or address description is filled out (`requiredOr`); `validateAsync` with `rxResource` that the name is unique
3. **Add a custom control** - Add `position` to the dialog's model; generate `position-control`, a `FormValueControl<Coordinate>` with `value = model.required()`, `touch = output()` and `transformedValue()` parsing `lat, lng`; style the input from `:host`; bind it in the dialog with `[formField]`
4. **Split the dialog into a sub-form** - Generate `playground-fields` with `fields = input.required<FieldTree<PlaygroundForm>>()` and the three text inputs bound to `fields().name` etc.; move `PlaygroundForm` and the name and `requiredOr` rules into an exported `playgroundSchema`; the dialog `apply()`s it, keeps `required(p.position)` and `validateHttp`, and binds `[fields]="form"`

---

### 7. Routing (slides 256-307)

Navigation, URL-based state management, and route protection in Angular.

**Topics covered:**
- Why routing matters: URL holds application state
- Defining routes: basic and nested, router-outlet
- Navigation: by code (Router.navigate) and by template (routerLink, routerLinkActive)
- **Parameters:** placeholders (:id), matrix parameters (path segment params), query parameters, reading params (observable vs. snapshot)
- Matrix vs. query parameters: when to use what, URL fragments breakdown
- **Guards:** CanActivate, CanActivateChild, CanDeactivate, CanLoad (all deprecated as class-based); functional guards (v14+) with CanActivateFn, CanDeactivateFn
- **Resolvers:** pre-fetching data before route activation; class-based (pre v14) and functional resolvers; reading resolved data
- **Route data:** static data on routes, reading in guards
- Using URL to save app state (filter via query params, state change flow)
- **Lazy loading:** loadChildren with modules and routes arrays, CanLoad guard

**Exercises:**
1. **Add routes to playground app** (p269-270) - Create map component; set up routing with '' and ':id' routes; replace click events with routerLink; use ActivatedRoute params to find selected playground via getById
2. **Restrict access with auth guard** (p287-288) - Set up login route with LoginComponent; create functional CanActivateFn guard using AuthService; pass returnUrl via matrix params for redirect after login
3. **Save state in the URL** (p299-300) - Add filterControl to sidebar; navigate on value changes using query params; extend combineLatest with query params observable for filtering; initialize filterControl from snapshot

---

### 8. Pipes & Directives (slides 308-354)

Creating custom pipes and directives - one module, two subjects.

**Topics covered:**
- **Pipes:** purpose (data transformation in templates), parameters, chaining
- Built-in pipes: LOCALE_ID dependent (CurrencyPipe, DatePipe, DecimalPipe, PercentPipe), JsonPipe, KeyValuePipe, AsyncPipe
- Building custom pipes: @Pipe decorator, PipeTransform interface, standalone
- Pure vs. impure pipes (pure: false), and a pure pipe that takes the changing value as an argument
- **Attribute directives:** adding behavior to existing elements
- **Structural directives:** conditionally adding/removing DOM elements

**Exercises:**
1. **Create a DistancePipe** (p321-323) - Build a pipe that returns the meters from the current location to each playground, then chain the ready-made `humanizeDistance` pipe after it (`553 m`, `Go get a cab`)
2. **Impure, then pure again** (p326) - See the badges go stale when the location changes; set `pure: false` and count the `transform` calls for one click; make the pipe pure again by passing the location as a second argument, and count again
3. **Create a SelectAllTextDirective** (p340) - Build an attribute directive that selects all text in an input on focus; bonus: a FocusDirective that focuses an empty description
4. **Create an IsInRoleDirective** (p353) - Build a structural directive that shows/hides the edit button based on user role

---

### 9. Signals (slides 355-402)

Angular's optimized change detection mechanism using reactive primitives.

**Topics covered:**
- **From zone.js to zoneless:** zone.js and its limits, zoneless by default for new apps (v21), OnPush the default (v22, the old default is now `Eager`), signal-based change detection updates only the affected view
- **Working with signals:**
  - WritableSignal: signal(), .set(), .update()
  - Computed signals: computed() - lazily evaluated and memoized
  - Signal equality functions for custom change detection
  - Effects: effect() - run side effects when signals change (stable since v20), lifetime and injection context
  - Reading without tracking: untracked()
  - Don't copy state with an effect: computed vs. an effect-kept copy (demo `/signals/computed-vs-effect`)
  - linkedSignal: writable derived state, short form and the long form that keeps the previous selection (stable since v20)
  - Which tool: computed, linkedSignal, resource, RxJS + toSignal, effect
  - Effect cleanup with onCleanup: cancelling timers and requests
- **Signal inputs:** input(), input.required() (stable since v19), transformers (booleanAttribute, numberAttribute, custom)
- **Function-based outputs:** output(), output with alias, outputFromObservable()
- **Model inputs:** model() for two-way data binding (stable since v19)
- **RxJS interop:** toSignal() (Observable to Signal, v20), toObservable() (Signal to Observable)
- What has been "signalified": @ViewChild/@ViewChildren, @ContentChild/@ContentChildren
- What hasn't changed: @HostListener, @HostBinding/host
- **Resource API (stable since v22):** rxResource(), httpResource(), resource() - unified pattern for fetch/cache/react; ResourceRef with value(), isLoading(), reload(), error(), status()
- **New in 21 and 22:** zoneless, OnPush default, stable resources, linkedSignal `set`, `debounced()` (experimental), Signal Forms
- Signals vs. Observables: when to use which

**Exercises:**
1. **Getting started with signals & effects** (p375-377) - Convert instance variables to signals; use effect to cache playgrounds in localStorage (only once they are loaded); initialize from localStorage; bonus: remove `Eager`
2. **Using input & output** (p384-386) - Convert @Input/@Output to signal-based input()/output() in sidebar; create SidebarListItemComponent with signal inputs; replace pipes with computed()
3. **Use two-way data binding** (p388) - Convert selectedPlayground to model() input; use two-way binding in home component; remove separate output; navigate on selection (event binding or effect: a discussion point)

---

### 10. State Management (slides 403-441)

Patterns and libraries for managing application state in Angular.

**Topics covered:**
- What is state: playgrounds, user profiles, etc.
- **Two kinds of state:** application state (global, entire app lifespan) vs. local/component state (provided at component level, shared across hierarchy)
- Where to put state: URL (address bar, query params, matrix params), forms (transient data)
- **The store concept:** centralized state handling, single source of truth, service vs. store relationship, store responsibility (loading, error, refresh)
- Store with RxJS (BehaviorSubject-based), store with signals (toSignal + WritableSignal)
- **rxResource for stores:** using rxResource properties (value, params, reload, error, isLoading, status), exposing as readonly resource
- **State management libraries** (pros/cons comparison):
  - NgRx Signal Store (built on Signals API, less boilerplate)
  - NgRx Store (enterprise workhorse - Actions, Reducers, Effects, devtools)
  - NgRx Component Store (local state, feature encapsulation)
  - NGXS (decorator-driven, Angular-idiomatic)
  - RxJS with services (the classic - no dependencies, flexible)

**Exercises:**
1. **Getting started & delete a playground** (p412-414) - Examine the app; add delete output to sidebar; implement delete using PlaygroundService; reload playgrounds after deletion; handle loading state
2. **Add a PlaygroundStore** (p419) - Create `state/playground.store.ts`; move playground, update, and delete logic from component into store; inject store instead of service; create separate error properties for read/update/delete
3. **Signal store with rxResource** (p434) - Simplify PlaygroundStore using three rxResource properties; expose as signals or readonly Resource; use computed for sorting; eliminate toSignal()

---

### 11. Performance & Change Detection

Finding and fixing what makes the playground app slow, with one rule for every lab: measure, change, measure again.

**Before the course:** install [Angular DevTools](https://chromewebstore.google.com/detail/angular-devtools/ienfalfjdbdpebioblfackkekamfmbnh) in Chrome. Plan B without the extension: Chrome's Performance panel with the Angular track (`ng.enableProfiling()` in the console).

**Topics covered:**
- What "slow" means for a user: startup, interaction, memory
- Change detection and zone.js: a cycle after every task; Eager (was Default) vs OnPush; `NgZone.runOutsideAngular`
- **Tools:** Angular DevTools Profiler, Chrome Performance panel (Angular track), `ng build` output, the esbuild bundle analyzer (`npm run build -- --stats-json`), Chrome Memory panel heap snapshots
- **Zoneless:** what schedules change detection without zone.js, OnPush as the default in v22, signals instead of plain fields; lists with `@for` `track` and `computed`
- **Loading less up front:** what ends up in `main` (whole icon packs defeat tree-shaking), lazy routes (`loadComponent`), `@defer` triggers and placeholders, when `@defer` costs more than it saves
- **Memory and the DOM:** leaks from intervals, listeners and third-party objects, detached DOM trees and retainers in heap snapshots, `DestroyRef` and `takeUntilDestroyed`

Each exercise is theory, then the exercise (groups work alone; the last step sends them back to the room), then a debrief with the measured numbers and an "In your app" slide: what to measure and try in your own app.

**Exercises:**
1. **Measure and leave the zone** - Profile 5 s of mouse moves over the map; create the Leaflet map with `runOutsideAngular`; profile again; bonus: run the footer interval outside the zone to see it freeze (try, then revert)
2. **Go zoneless and move to signals** - Measure the build and the Profiler; remove `zone.js` from the polyfills, use `provideZonelessChangeDetection()`; make the footer's seconds a signal and measure; drop `Eager` in all seven components and measure again
3. **Load less up front** - Find what is in `main` with the esbuild analyzer; `loadComponent` for the detail route, `@defer (on idle)` around the map, try `@defer (on viewport)` on the footer, measure and revert, register only the used icon; compare Initial total after each change.
4. **Memory and the DOM** - Heap snapshots before and after 5 rounds of home and detail; read the retainers; `map.remove()` and `clearInterval` in `DestroyRef.onDestroy`; bonus: `takeUntilDestroyed(this.destroyRef)` on the map's three subscriptions

---

## Exercise Progression

Each module builds on the same playground-finder application. Labs are organized as:

| Module | Folder | Exercises |
|--------|-----------|-----------|
| RxJS | `courses/rxjs` | 4 exercises + 1 extra |
| Dependency Injection | `courses/di` | 3 exercises |
| Components | `courses/components` | 3 exercises |
| Unit Testing | `courses/unit-test` | 4 exercises |
| Reactive Forms | `courses/reactive-forms` | 3 exercises |
| Signal Forms | `courses/signal-forms` | 4 exercises |
| Routing | `courses/routing` | 3 exercises |
| Pipes & Directives | `courses/pipes-and-directives` | 4 exercises |
| Signals | `courses/signals` | 3 exercises |
| State Management | `courses/state-management` | 3 exercises |
| Performance | `courses/performance` | 4 exercises |

The workspace these courses live in (steps, zips, the `adv` CLI, the slides) is described in [../README.md](../README.md).
