# Demo showcase guide

How to walk through the examples in `src/app`. This file stays out of `demo.zip`, so students don't get it.

Start the demo:

```bash
npm start
```

Dev server runs on **http://localhost:4201**.

---

## State management

Source: `src/app/state-management`
Base URL: `http://localhost:4201/state-management`

The route shell is `StateManagementComponent` (`state-management.component.ts`) — a tab bar with a `<router-outlet>`. The parent route also provides a `StateListenerService` via `useClass: GlobalStateListenerService` (`state-management.routes.ts:16-21`); some children use it, some override it.

Order to demo: **Global → Local → URL → Form → RxJS store → Signal store → RxResource store**. Each builds on the previous one.

### 1. Global state — `/state-management/global`

**Files:** `feature/global-state.component.ts`, `shared/state-listener/state-listener.service.ts`

**What it shows:** a service-as-singleton scoped to the route subtree. The component does *not* declare its own `providers`, so it inherits the `StateListenerService` instance provided at the parent route level.

**Demo flow:**
1. Click **Update State** a few times — the displayed state changes.
2. Click **Register** on a couple of the 5 listener cards. They appear in `Subscribers`.
3. Navigate to **Local state** and back to **Global state**.
4. Point out that the listeners and the last state are still there. The service outlived the component.
5. Show the commented-out `this.#service.clear()` in `ngOnDestroy` (`global-state.component.ts:36-40`) — with a service whose lifetime exceeds the component's, *you* are responsible for cleanup.

**Talking point:** despite the name, this is not application-global. It is "global" only relative to the component subtree. The route comment at `state-management.routes.ts:19` calls this out.

### 2. Local state — `/state-management/local`

**Files:** `feature/local-state.component.ts`

**What it shows:** the same service API, but the component declares its own `providers: [{ provide: StateListenerService, useClass: LocalStateListenerService }]` (`local-state.component.ts:23-28`). A fresh instance is created on enter and torn down on leave.

**Demo flow:**
1. Repeat the same steps as Global: Update State, Register listeners.
2. Navigate to **Global** and back to **Local**.
3. Listeners and state are gone — the service was destroyed and recreated.

**Talking point:** identical template, identical service class — the only change is *where* it's provided. That single decision controls lifetime, sharing, and cleanup obligations. Use this slide to introduce DI hierarchy as a state-scope tool.

### 3. URL state — `/state-management/url`

**Files:** `feature/url-state.component.ts`, route config at `state-management.routes.ts:36-50`

**What it shows:** the URL as the source of truth. Three buttons each navigate with a different combination of query params, matrix params, and route params (the buttons regenerate random values every 500 ms via a `timer` so each click is fresh).

**Demo flow:**
1. Click **Navigate with query params** — show the `?a=…&b=…` in the URL and in the rendered `Query Params`.
2. Click **Navigate with placeholder and matrix params** — point out the `;matrixKey=…` segment in the URL.
3. Click **Navigate with child-route placeholder and matrix params** — show that the child component (`UrlStateChildRouteComponent`) renders its own params via its own `ActivatedRoute`.
4. Reload the page — state survives, because it lives in the URL.
5. Copy/paste the URL into a new tab — it restores fully.

**Talking point:** URL state is shareable, bookmarkable, and back/forward-button-friendly for free. Use it for filters, selected ids, view modes — anything a user would expect to keep across reload.

### 4. Form state — `/state-management/form`

**Files:** `feature/form-state.component.ts`

**What it shows:** Reactive Forms as a state container, plus a small bridge between a `FormControl` and the URL.

**Demo flow:**
1. Type into Name / Email — show the per-control flags (`valid`, `invalid`, `dirty`, `touched`) update independently.
2. Show the live `form.value` JSON dump and the form-level flags.
3. Type into the **Filter** input — the URL updates with `;filter=…` matrix param on every change (`valueChanges` → `router.navigate`).
4. Reload — note that the filter input is *not* yet rehydrated from the URL on load. The `//TODO` at `form-state.component.ts:65` is intentional and a natural lab continuation.

**Talking point:** Reactive Forms already give you validation, dirty tracking, and value streams. Combined with URL state, you get persistent, shareable form state.

### 5. RxJS service store — `/state-management/rxjs-store`

**Files:** `feature/rxjs-service-store/` (`rxjs-service-store.component.ts`, `rxjs-playground.store.ts`, `rxjs-playground.service.ts`)

**What it shows:** the classic "service with a Subject" store pattern — observable-first.

**Demo flow:**
1. Show the list rendering with `playgrounds | async`, plus loading and error branches.
2. Edit a playground name/description in any row, click **Save**. The row briefly pulses (`update-effect` animation) when the input signal changes.
3. Open `rxjs-playground.store.ts` — point out:
   - `#refresh = new BehaviorSubject<void>` driving the pipeline.
   - `playgrounds` is a `shareReplay(1)` observable built from `#refresh.pipe(switchMap(...))`.
   - `update()` calls the service, then `#refresh.next()` to re-trigger the list.
   - `loading` and `error` exposed as Subjects.
4. The component template uses the `async` pipe everywhere — no manual subscribe.

**Talking point:** all reactivity is RxJS. Works fine, but you carry the cost of `async` pipes, `shareReplay`, and Subjects.

### 6. Signal service store — `/state-management/signal-store`

**Files:** `feature/signal-service-store/` (`signal-service-store.component.ts`, `signal-playground.store.ts`)

**What it shows:** the same store, ported to Signals. Same UI, different primitive.

**Demo flow:**
1. UX is identical to the RxJS store — emphasize that.
2. Open `signal-playground.store.ts` and put it side-by-side with `rxjs-playground.store.ts`. Highlights:
   - `loading`, `error`, `updateError` are `signal(...)` instead of Subjects.
   - `playgrounds` uses `toSignal(...)` over the same RxJS pipeline — bridge into the signal world.
   - `update()` returns a `Promise<void>` via `firstValueFrom(...)`.
3. Component template drops `| async` everywhere — `loading()`, `error()`, `playgrounds()` are direct signal reads.

**Talking point:** for component consumers, Signals collapse the boilerplate. The store can still use RxJS internally where it shines (HTTP, switchMap), then expose Signals at the boundary.

### 7. RxResource service store — `/state-management/rxresource-store`

**Files:** `feature/rxresource-service-store/` (`rxresource-service-store.component.ts`, `rxresource-playground.store.ts`)

**What it shows:** the same store again, this time using Angular's `rxResource` primitive — loading state, error state, and reload are baked in.

**Demo flow:**
1. UX still identical.
2. Open `rxresource-playground.store.ts`:
   - `#playgroundsResource = rxResource({ stream: () => this.#service.list(), defaultValue: [] })` — that single line replaces the BehaviorSubject + pipeline + shareReplay from the RxJS version.
   - `#updateResource` is parameterised with `params: () => this.#update()` and triggers `#playgroundsResource.reload()` on success.
   - `playgroundsLoading`, `playgroundsError` come straight from the resource — no manual tracking.
3. The component template binds to `store.playgroundsLoading()`, `store.playgroundsError()`, `store.playgrounds()`.

**Talking point:** show all three stores in the same conversation. Same feature, three eras: Subject-based RxJS → Signals over RxJS → declarative `rxResource`. Each step removes wiring you previously had to write.

---

## Summary slide order

| Path | Concept | Key takeaway |
| --- | --- | --- |
| `/global` | DI scope at the parent route | Service outlives component → manual cleanup |
| `/local` | DI scope at the component | Service lifetime = component lifetime |
| `/url` | Router as state | Reload-safe, shareable, free history |
| `/form` | Reactive Forms + URL bridge | Forms are state + validation in one |
| `/rxjs-store` | Observable service store | Subjects + `shareReplay` + `async` pipe |
| `/signal-store` | Signal-facing store | RxJS inside, Signals out |
| `/rxresource-store` | `rxResource` primitive | Loading/error/reload, declared not wired |

---

## Performance

Source: `src/app/performance`
Base URL: `http://localhost:4201/performance`

Start with `npm run start:no-hmr` for this one: with HMR (the `ng serve` default) the dev server loads every `@defer` chunk up front.

The route shell is `PerformanceComponent` (`performance.component.ts`), the same tab bar + `<router-outlet>` as state management. The demo app runs zoneless. Add `?zone` to the URL to boot it with zone.js instead (`src/main.ts` loads zone.js before Angular); the change detection page has a button for it.

Order to demo: **Change detection → @defer → Leaks**. Change detection goes with the intro and the theory of exercises 1–2, `@defer` with the theory of exercise 3, leaks with exercise 4. Show `/performance/images` only if someone asks about images.

### 1. Change detection tree — `/performance/change-detection`

**Files:** `change-detection-2/root.component.ts` (the page), `a.component.ts`, `branch.component.ts`, `leaf.component.ts`, `strategies.ts`, `check-counter.ts`

**What it shows:** which components Angular checks after a click, a changed input or a signal, Eager vs OnPush, as a tree of seven nodes: A on top, B and C below, B1, B2, C1, C2 as leaves.

A has no inputs. Every parent passes two values to both its children: `primitive` through `@Input()` and `signal` through `input()`; the **primitive +1** and **signal +1** buttons change them. A node flashes yellow and its **checks** counter goes up when Angular checks it (a template binding calls `checked()` from `check-counter.ts`, which draws from outside Angular, so the flash never causes a check). Every button is a plain `(click)`. The **Eager ⇄ / OnPush ⇄** button on a node, and **All Eager** / **All OnPush**, rebuild the nodes as the other strategy, so their counters start again at 1. **Zoneless ⇄** reloads the page with or without `?zone`; every step below gives the same counts in both modes.

**Demo flow:**
1. **All Eager**, click **click** on B1 — every node flashes, every counter +1.
2. **All OnPush**, click **click** on B1 — only B1, B and A flash. A listener marks its node and the path to the root.
3. **primitive +1** on A — A, B and C flash, the leaves don't: B and C got a new input, their own outputs to the leaves didn't change.
4. **start signal interval** on B1 — the click checks B1, B, A once, then only B1 flashes, once a second. The signal marks B1 alone; Angular walks down to it without checking A or B. **stop signal interval**.
5. **start primitive interval** on B1, wait 3 s — nothing flashes, `ticks: primitive` stays 0. **stop primitive interval**: that click checks B1 and it shows 3. A plain field changed in a timer tells Angular nothing.
6. **All Eager**, **start signal interval** on B1 — every node flashes every second. Eager nodes are checked whenever a check passes them, whatever started it.
7. Still All Eager, **Zoneless ⇄** to zone.js, **start primitive interval** on B1 — every node flashes every second and the primitive counts up: zone.js runs a check after every timer. Zoneless, the same click gives no flash and a frozen 0. This is the only step where the two modes differ.

**Talking point:** OnPush plus signals means Angular checks the path to what changed and nothing else. Inspired by Matthieu Riegler's [Angular change detection demo](https://jeanmeche.github.io/angular-change-detection/).

### 2. `@defer` triggers — `/performance/defer`

**Files:** `defer/defer-board.component.ts`, `defer/loaded/*.ts` (one component per chunk)

**What it shows:** each `@defer` block becomes its own JS chunk, fetched when its trigger fires (`defer-board.component.ts:27-100`).

**Demo flow:**
1. DevTools, Network, filter **JS**, reload. `idle-loaded.component-….js` and `prefetch-loaded.component-….js` arrive at once; `timer-loaded…` about 3 s later. The green card names the chunk it came from.
2. Hover **Hover me** — `hover-loaded…` appears in the list.
3. Click **Click me** — `interaction-loaded…`.
4. Tick **show()** — `when-loaded…`. Untick it: the block stays (`when` is one-shot).
5. Click **Downloaded already. Click me** — it renders, and no new request: `prefetch on idle` already fetched it in step 1.
6. Scroll down — `viewport-loaded…` loads when its box comes into view.
7. Throttle to **Slow 4G**, reload, click **Click me** — **Loading ...** shows for about a second before the card. Locally a chunk arrives in well under 100 ms, so `@loading (after 100ms)` never shows without throttling.
8. Set throttling back to **No throttling**.

**Talking point:** wrap the heavy thing below the fold or behind a click in `@defer` and it leaves `main`. In lab 3 that's the map, with `@defer (on idle)`; the footer, which is small and in view, gets bigger when deferred.

### 3. ngSrc — `/performance/images` (optional, no slide)

**Files:** `images/images.component.ts`, `src/assets/performance/*.webp`

**What it shows:** `NgOptimizedImage` tells you in dev mode when the LCP image lacks `priority` (`images.component.ts:29`).

**Demo flow:**
1. Open the console. Click **Reload without priority** — Angular logs error **NG02955** for `hero.webp`: it is the LCP element and has no `priority`.
2. Click **Reload with priority** — the heading says "with `priority`" and the console stays clean.
3. Scroll down: `fill` (no width/height, fills its `position: relative` box) and `placeholder` (a tiny blurred data URL). With **Slow 4G** the placeholder shows before the swings image arrives.

Use the reload buttons, not the tabs: LCP is measured on a fresh page load only. The `ngSrc` paths start with `/` on purpose: the LCP check resolves a relative path against the page URL, not `<base href>`, and would never match.

**Talking point:** swap `src` for `ngSrc` with `width` and `height`, add `priority` to the one image above the fold, and let the console tell you which one that is.

### 4. Leaks — `/performance/leaks`

**Files:** `leaks/leaks.component.ts`, `leaks/leaky.component.ts`

**What it shows:** a component that starts a `setInterval`, adds a `window` listener and subscribes to an app-wide subject, and never cleans up (`leaky.component.ts:41-57`). Every destroyed instance stays in memory. **Use the fix** switches it to `DestroyRef.onDestroy` + `takeUntilDestroyed()`. The counters use a `FinalizationRegistry`, so **Collected** moves only after a garbage collection: DevTools, Memory, **Collect garbage** (bin icon).

**Demo flow:**
1. Click **Create the playground card** — a red card ticks every second. Click **Send an update**: "last update: Havrebakkens Legeplads". **Created 1**.
2. Click **Destroy the playground card**, then **Create** / **Destroy** twice more — **Created 3, Still alive 3**.
3. Collect garbage — **Collected 0, Still alive 3**. The interval, the listener and the subscription still point at every card.
4. Reload. Tick **Use the fix**, **Create** / **Destroy** three times, collect garbage — **Created 3, Collected 3, Still alive 0**.
5. Optional, Map vs WeakMap: **Cache 1000 playgrounds in each**, **Drop the playgrounds**, collect garbage — WeakMap collected **1000**, Map collected **0** (size still 1000). **map.clear()**, collect garbage — Map collected **1000**.

**Talking point:** anything you start in a component (interval, listener, subscription, third-party map) gets its cleanup in `DestroyRef.onDestroy` right next to it. The first thing you measure is whether the count of a component in a heap snapshot goes back down after you leave the page.

### Summary slide order

| Path | Concept | Key takeaway |
| --- | --- | --- |
| `/change-detection` | Eager vs OnPush, inputs, signals | A click checks the path to the root; a signal checks one node |
| `/defer` | `@defer` triggers | One block, one chunk, loaded when the trigger fires |
| `/images` | `NgOptimizedImage` | `priority` on the LCP image, the console tells you which |
| `/leaks` | Cleanup with `DestroyRef` | Uncleaned intervals and subscriptions keep every instance alive |

---

## Signal forms

Source: `src/app/signal-forms`
Base URL: `http://localhost:4201/signal-forms`

The route shell is `SignalFormsComponent` (`signal-forms.component.ts`), a tab bar and a `<router-outlet>`, the same four tabs as `/reactive-forms` so you can show the two side by side. The parent route provides `provideSignalFormsConfig({ classes: NG_STATUS_CLASSES })` (`signal-forms.routes.ts`), so the `ng-*` classes are on the inputs as in reactive forms. Open the console before you start: every page logs its model from an `effect`.

Order to demo: **TOP - 5 → Arrays → Validators → Custom controls**, the order of the slides.

### 1. Field state — `/signal-forms/top-5`

**Files:** `top-five/top-five.component.ts`, `top-five/top-five.component.html`

**What it shows:** a form built from a signal, and its state as signals in the inspector on the right.

**Demo flow:**
1. Type `Ada` in Name: `touched()` and `dirty()` light up, the console logs the model.
2. Type `ada` in E-mail and tab out: the e-mail state shows `invalid()` true and `errors()` `email`. Inspect the input: `ng-invalid ng-dirty ng-touched`.
3. Fill the two "Set from code" inputs (`Grace`, `grace@navy.mil`), click **model.set**: the value changes, `touched()` and `dirty()` stay true.
4. Click **reset**: same value, `touched()` and `dirty()` go false.
5. Click **Disable**: the e-mail input disables, and `form().value()` still has the e-mail. (Reactive forms drop a disabled control from `value`.)

**Talking point:** the value is a signal you own; `form()` is the state, `form.email` is a field. There is no `valueChanges` and no `emitEvent`.

### 2. Arrays — `/signal-forms/form-array`

**Files:** `form-array/form-array.component.ts`, `form-array/form-array.component.html`

**What it shows:** an array in the model is an array of fields, with `applyEach` rules.

**Demo flow:**
1. Type `not-an-email` in Email address, press Enter: row 1 appears with `ng-invalid` (inspect it).
2. Edit row 0: the console logs the new array.
3. Click **Save**: the console logs the whole model.

**Talking point:** adding an item is `model.update()`. No FormArray, no `push` of a new control.

### 3. Validators — `/signal-forms/validators`

**Files:** `validators/validators.component.ts` (also holds `ErrorMessageComponent`), `src/assets/signal-forms/zips.json` (all 1,175 Danish zip codes 1000–9990, from the 2019 list in [jonasbn/bdkpst](https://github.com/jonasbn/bdkpst))

**What it shows:** built-in, cross-field and async rules in one schema, and the pending state.

**Demo flow:**
1. Name `Ada`, zip `123`, tab out: the error under the zip is `[ { "kind": "pattern" } ]`. Network tab: no request.
2. Zip `2100`: **Status** turns PENDING for half a second (the `debounce: 500`), then a `zips.json` request.
3. City is still empty: the group error `[ { "kind": "required", "message": "city" } ]`. Type `København Ø`: Status VALID.
4. Zip `9999`: `[ { "kind": "nonExistingZip" } ]`.

**Talking point:** async rules run only after the sync rules on the same field pass. While pending, `valid()` and `invalid()` are both false.

The lookup is a local file because the public zip API (`api.dataforsyningen.dk/postnumre`) now answers 401. `/reactive-forms/validators` still calls that API, so its zip check fails today.

### 4. Custom controls — `/signal-forms/custom-controls`

**Files:** `custom-controls/custom-controls.component.ts` and `.html`, `custom-controls/cpr-control/cpr-control.component.ts`, `custom-controls/address-form/address-form.component.ts` and `.html`, `custom-controls/address.model.ts`

**What it shows:** two ways to reuse form UI. The CPR number is a custom control, a `FormValueControl<string>`: one input, `value = model()`, `disabled = input()`, `touch = output()`, no providers, no `form()` inside. It checks the format itself with `transformedValue()`: `parse` turns `010190-1234` into `0101901234` for the model, or reports `{ kind: 'cpr' }` on the parent's field and leaves the model alone. The addresses are a sub-form, not a control: `AddressFormComponent` takes the parent's `FieldTree<Address>` as an input, `[fields]="form.homeAddress"`, so there is one form and the parent's rules reach its inputs. Its zip rule is exported as `addressSchema` and the parent `apply()`s it.

**Demo flow:**
1. CPR `310290-1234`, tab out: red marker, errors `[ { "kind": "cpr" }, { "kind": "required" } ]` (31 February, and the model still has `""`).
2. CPR `010190-1234`, tab out: valid. The console logs `cpr: "0101901234"`.
3. Home zip `12`, tab out: the zip input itself turns red, the home errors list `required` (street) and `pattern` (zip). Focus the home street and tab out: red too.
4. Empty the work street, tab out: still valid, the parent has no rule for it. Work zip `99`: red, `pattern`, from the same `addressSchema`.
5. Tick **Is company**: the CPR input and all 5 home inputs disable. Untick: they enable again.

**Talking point:** a `FormValueControl` holds one value. When you see `form()` inside one, it should be a sub-form that gets the parent's field. Compare `cpr-control.component.ts` with the address control in `src/app/reactive-forms`: five ControlValueAccessor and Validator methods and two providers, against a `model()`, an `input()` and an `output()`.

### 5. Reactive & template — `/signal-forms/interop`

**Files:** `interop/interop.component.ts` and `.html`, plus the CPR control from section 4.

**What it shows:** since v22 the same signal forms control works with `formControlName` and `[(ngModel)]`, no ControlValueAccessor. The control's CPR error ends up in the reactive `FormControl` (`{ cpr: { kind: 'cpr' } }`). Two traps, both fixed in `cpr-control.component.ts`: `model.required()` does not compile with `formControlName`/`ngModel` (NG8008), so `value` is `model('')`; `ngModel` writes `null` first, so `format` checks for it.

**Demo flow:**
1. Reactive CPR `12`, tab out: red marker (`ng-invalid ng-touched` on `loop-cpr-control`). `reactive.value` stays `{ cpr: '' }`.
2. Template-driven CPR `12`, tab out: red marker.
3. Both `010190-1234`, tab out: the markers go away. The console logs `formControlName 0101901234` and `ngModel 0101901234`.

**Talking point:** start with the next custom control, not with a migration. It works in the forms you already have.

### Summary slide order

| Path | Concept | Key takeaway |
| --- | --- | --- |
| `/top-5` | Field state, set vs reset, disabled | The value is a signal you own |
| `/form-array` | Arrays, `applyEach` | An array in the model is an array of fields |
| `/validators` | Schema rules, cross-field, `validateHttp` | Async runs after sync; pending is neither valid nor invalid |
| `/custom-controls` | `FormValueControl`, `transformedValue()`, a sub-form with a `FieldTree` input | A control is one value and checks its own format; a group of fields is a sub-form |
| `/interop` | `formControlName`, `ngModel` on a `FormValueControl` | Since v22 the new control works in old forms |

---

## Pipes

Source: `src/app/pipes`
Base URL: `http://localhost:4201/pipes`

The route shell is `PipesComponent` (`pipes/pipes.component.ts`), a tab bar and a `<router-outlet>`. Open the console before you start: the async, my first and impure pages log to it.

Order to demo: **JSON → KeyValue → My first → My first impure → Async**, the order of the slides. My first impure goes with the "Pure" slide after exercise 1, and Async right after it: the async pipe is the built-in impure pipe.

### 1. JSON — `/pipes/json`

**Files:** `json/json.component.ts`

**What it shows:** `{{ login | json }}` prints the object the form fills in, as you type.

**Demo flow:**
1. The panel on the right shows `{}`.
2. Type an email — `"email"` appears in the JSON.
3. Tick **Remember me** — `"rememberMe": true` appears.

**Talking point:** the `json` pipe is a debugging tool. Drop it in a template when you want to see what an object holds right now.

### 2. KeyValue — `/pipes/keyvalue`

**Files:** `key-value/key-value.component.ts`

**What it shows:** `keyvalue` turns an object and a `Map` into entries `@for` can loop over, chained with `uppercase`.

**Demo flow:**
1. Point at **My object**: the code declares `b` before `a`, the page shows A first.
2. Point at **My map**: declared `b, a`, shown `A, B`.
3. Optional: in `key-value.component.ts` change the first loop to `myObject | keyvalue: originalOrder` — B comes first again.

**Talking point:** `keyvalue` sorts by key. Pass a compare function when the order you declared matters.

### 3. My first pipe — `/pipes/my-first`

**Files:** `my-first/my-first.pipe.ts`, `my-first/my-first.component.ts`

**What it shows:** the pipe from the "My first pipe" slide, running on an input.

**Demo flow:**
1. Type in the field — the right side reads `My first <your text>`.
2. The console logs `Pure <your text>` once per change.
3. Click another tab — the console logs `Pure pipe destroyed`.

**Talking point:** a pipe is a class with a `transform` method. Angular calls it again only when its input changes.

### 4. Pure vs impure — `/pipes/my-first-impure`

**Files:** `my-first-impure/my-first-impure.pipe.ts`, `my-first-impure/my-first-impure.component.html`

**What it shows:** a pure pipe, an impure pipe and a method call side by side, while something unrelated runs change detection.

**Demo flow:**
1. Clear the console.
2. Move the mouse over **Mouse here🐁** — the console fills with `Impure pipe` and `In a method`. No `Pure pipe`.
3. Type in the field — now `Pure …` logs too, once per keystroke.

**Talking point:** an impure pipe and a template method run on every change detection. A pure pipe runs only when its input changes.

### 5. Async — `/pipes/async`

**Files:** `async-pipe/async-pipe.component.ts`

**What it shows:** the same `date$` shown twice: once with `| async`, once with a manual `subscribe` into a signal.

**Demo flow:**
1. Both clocks tick every second.
2. Open the console — each second logs twice. Two subscribers, two timers.
3. Show the constructor: the manual subscribe needs `takeUntilDestroyed()` and a signal to hold the value. The async pipe needs neither.
4. Click **KeyValue** — the logging stops. Both subscriptions ended with the component.
5. Optional: uncomment `shareReplay` in `date$`, add it to the `rxjs/operators` import and reload — one log per second.

**Talking point:** the async pipe subscribes, unsubscribes and marks the component for check. Every manual subscribe is cleanup you have to remember.

### Summary slide order

| Path | Concept | Key takeaway |
| --- | --- | --- |
| `/json` | `json` pipe | See an object in the template |
| `/keyvalue` | `keyvalue` pipe, chaining | Sorted by key unless you pass a compare function |
| `/my-first` | A custom pure pipe | `transform` runs when the input changes |
| `/my-first-impure` | Pure vs impure vs method | Impure and methods run on every check |
| `/async` | `async` pipe vs manual `subscribe` | No cleanup to remember |

---

## Directives

Source: `src/app/directives`
Base URL: `http://localhost:4201/directives`

The route shell is `DirectivesComponent` (`directives/directives.component.ts`), one tab bar with an **Attribute** and a **Structural** group. Routes are in `directives.routes.ts`. The attribute directives themselves live in `src/app/shared/directive/`.

Order to demo: **Built-in → Built-in [class.] → Select all** with the attribute directive slides, **@if → @for → @switch** on the "Built-in" structural slide, **isInRole** on "Additional input" and "Variables are also possible".

### 1. ngClass and ngStyle — `/directives/attribute/built-in`

**Files:** `attribute/builtin-attribute/builtin-attribute.component.html`, `builtin-attribute.component.ts`

**What it shows:** a traffic light switched by `[ngClass]` (string and object form) and `[ngStyle]`, with the template next to it.

**Demo flow:**
1. Wait five seconds — the light moves on, and the line in the code that is now true turns black.
2. Point at the two `ngClass` forms and the `ngStyle` line.

**Talking point:** `ngClass` and `ngStyle` take an expression and set classes and styles for you.

### 2. [class.] and [style.] — `/directives/attribute/built-in-class-dot`

**Files:** `attribute/builtin-attribute/builtin-attribute-class-dot.component.html`

**What it shows:** the same traffic light with `[class.active]` and `[style.opacity]`.

**Demo flow:**
1. Click **Built-in** and **Built-in [class.]** back and forth — same light, shorter template.

**Talking point:** for one class or one style, the binding is shorter than the directive and needs no import.

### 3. Select all and loopExpand — `/directives/attribute/select-all`

**Files:** `shared/directive/select-all.directive.ts`, `shared/directive/expand.directive.ts`, `attribute/select-all/select-all.component.html`

**What it shows:** an input with two attribute directives: `selectAll` selects the text on focus, `loopExpand` widens the field while it has focus.

**Demo flow:**
1. Click in **Some text** — all text is selected, the field grows, `hasFocus` reads `true` and the host listener line on the right turns bold.
2. Click outside — the field shrinks back.
3. Point at the directive code: `host: {}` for the listener, `inject(ElementRef)` for the element.

**Talking point:** this is exercise 3. A `host` listener and the element are all an attribute directive needs.

### 4. Focus empty (optional, no slide) — `/directives/attribute/focus-empty`

**Files:** `shared/directive/focus-empty.directive.ts`, `attribute/focus-empty/focus-empty.component.html`

**What it shows:** a directive on a `<form>` that focuses the first empty required field on submit.

**Demo flow:**
1. Type a first name, click **Submit** — the cursor jumps to **Last name**.
2. Fill in the last name, click **Submit** — the alert shows for a second.

**Talking point:** the selector `form[focusEmpty]` limits a directive to one kind of element.

### 5. @if — `/directives/structural/ng-if`

**Files:** `structural/ng-if/ng-if.component.html`

**What it shows:** `@if` / `@else` adding and removing an element, and the old `*ngIf` form below it.

**Demo flow:**
1. Click **Make it blue** — the red box leaves the DOM, the blue one is created. The branch that renders is lit in the code.
2. Inspect the stage in DevTools — only one box exists.
3. Point at the grey **Old form** block: the same thing with `*ngIf` and an `<ng-template>`.

**Talking point:** `@if` replaced `*ngIf`. You will still read `*ngIf` in older code, and `ng generate @angular/core:control-flow` migrates it.

### 6. @for — `/directives/structural/ng-for`

**Files:** `structural/ng-for/ng-for.component.html`, `ng-for/collapse-state/collapse-state.component.ts`

**What it shows:** 2500 rows with `$index`, `$count`, `$odd`, `$first`, `$last`, and what `track` does to component state.

**Demo flow:**
1. Click **Toggle** on the first row and type in the textarea.
2. Click **Lets simulate new backend call...** — the timestamps change, the open card and your text stay. `track card.orderNo` reuses the row.
3. Switch the toggle to **track card**, open a card, type, simulate again — the card closes and the text is gone. New objects, new rows.
4. Optional: record the simulate click in the Angular DevTools profiler for both settings.

**Talking point:** `track` decides which rows Angular keeps. Track an id, never the object.

### 7. @switch — `/directives/structural/ng-switch`

**Files:** `structural/ng-switch/ng-switch.component.html`

**What it shows:** `@switch` picking one `@case` every second, the matching line bold in the code.

**Demo flow:**
1. Watch the number change every second; the first second shows `?` from `@default`.
2. Inspect the tile in DevTools — only the current `<span>` exists.

**Talking point:** reach for `@switch` when one value picks one of several blocks. It reads better than a chain of `@else if`.

### 8. Custom structural directive — `/directives/structural/is-in-role`

**Files:** `structural/is-in-role.directive.ts`, `structural/user.service.ts`, `structural/is-in-role/is-in-role.component.html`

**What it shows:** `*loopIsInRole` with `else` and `role as r`, driven by the role on the left.

**Demo flow:**
1. Signed in as **Anonymous**: only the anonymous line, and the else template "I wish I was an admin😭".
2. Click **User** — the user line appears, and "My role is user" updates in the anonymous line.
3. Click **Admin** — all three lines, the else template is gone.
4. Show `is-in-role.directive.ts`: two inputs named after the selector, a `computed` picks the template, an `effect` creates the view.

**Talking point:** `*` is sugar for an `<ng-template>` plus inputs prefixed with the selector name. That is how `else` and `role as r` reach your directive.

### Summary slide order

| Path | Concept | Key takeaway |
| --- | --- | --- |
| `/attribute/built-in` | `ngClass`, `ngStyle` | Classes and styles from an expression |
| `/attribute/built-in-class-dot` | `[class.]`, `[style.]` | One class, one binding |
| `/attribute/select-all` | Custom attribute directives | `host` listener plus the element |
| `/structural/ng-if` | `@if` vs `*ngIf` | `@if` replaced `*ngIf` |
| `/structural/ng-for` | `@for`, `track` | Track an id, keep the row's state |
| `/structural/ng-switch` | `@switch` | One value, one block |
| `/structural/is-in-role` | Custom structural directive | `*` microsyntax: inputs and a context |

---

## TODO — other demo areas

The rest of `src/app` will be added in follow-up sections.
