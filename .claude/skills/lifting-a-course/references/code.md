# Code conventions for labs, solutions and demos

Every `step-N`, every demo route a slide cues, and every slide snippet is written the way the reference course writes Angular 22. The reference course is `courses/signal-forms/step-5/src`. Where this file and that code disagree, this file wins and the code gets fixed. Its known gaps are in `TODO.md` (Danish UI text, `ngbAutoFocus`, a plain-field `title`, a public `initialize`): don't copy them.

## Topic first, then conventions

Before applying anything below, write down in the diagnosis what the course **teaches the old way on purpose**:

- the course's topic, e.g. RxJS operators in `rxjs`, the `BehaviorSubject` store in `state-management`, `FormControl` in `reactive-forms`, the `*` microsyntax of a custom structural directive in `pipes-and-directives`
- the seeded "before" of a lab, e.g. the RxJS services in `signals` step-1 that the course migrates

That code stays as the course needs it. Everything else in the app is scaffolding and follows this file.

The conventions apply to the whole app, not file by file: when a service becomes a signal, its consumers change in the same pass, including topic code that reads it.

If a convention removes something a slide or the notes teach (an `unsubscribe` step, a "watch it break under OnPush" demo), list it in the diagnosis and change the slide or turn the demo around. Keep the old code only when it is the topic.

Conventions never change what the app does. Start center, zoom, markers, texts and timing stay as the course has them, even where the reference course differs.

## What lab code looks like

```ts
@Component({
  selector: 'loop-sidebar',
  templateUrl: './sidebar.component.html',
  imports: [
    FaIconComponent,
    DefaultDescriptionPipe,
    DistancePipe,
  ]
})
export class SidebarComponent {

  playgrounds = input<Playground[]>([]);
  selected = output<Playground>();

  protected selectedPlayground = signal<Playground | undefined>(undefined);
  protected location = inject(LocationService).location;

  protected selectPlayground(playground: Playground) {
    this.selectedPlayground.set(playground);
    this.selected.emit(playground);
  }

}
```

### Members

- **Visibility.** Three kinds:
  - Public: `input()`, `output()`, `model()`, and members that are public by contract: `transform`, `ControlValueAccessor` methods, methods called from another class (`static open`). A method only the class's own `static` calls is `#private`.
  - `protected`: used only by the template or by `host: {}` metadata.
  - `#private`: everything else, also `static #CONSTANT`. Never the `private` keyword.
- **Injection.** `inject()` in a field declaration. No constructor parameters. A dependency used once goes straight into the field: `protected location = inject(LocationService).location`.
- **Constructor.** Only for `effect()`, `afterNextRender()`, `takeUntilDestroyed()` subscriptions and browser API setup. No `ngOnInit` that only builds state; that state is a field initializer. `ngOnInit` stays for work that needs input values, like focusing an element.
- **Inputs.** `input.required()` when there is no sensible default; otherwise `input(default)` and no `| undefined`. An input that is optional by design, like an else `TemplateRef`, is `input<T>()`.
- **Order.** `static` members, inputs and outputs, injected `#` fields, other `#` state, protected state and `computed`s, constructor, public methods, protected methods, `#private` methods. Blank line after the class's opening brace.

### State

- **Signals for state the app owns.** `signal`, `computed`, `httpResource` with `defaultValue` for HTTP. A service keeps the writable signal `#private`, changes it through a method (`setRole()`), and exposes `asReadonly()` when another class reads it. Dedupe with the signal's `equal` option, not `distinctUntilChanged`.
- **`effect()` only pushes into imperative code** (Leaflet, `ViewContainerRef`, `console`). It never sets another signal; that is a `computed`.
- **Cleanup** is `effect(onCleanup => …)` or `inject(DestroyRef).onDestroy(…)`. No `ngOnDestroy` with a subscription array, no `subscribe` without cleanup.
- **RxJS where the API is a stream** (`valueChanges`, the course topic). Bridge with `toSignal` or `takeUntilDestroyed()`.
- **Geolocation falls back** to Blågårds Plads when the student blocks location (see `LocationService` in the reference course), and only when it has no location yet: `watchPosition` can report an error after a good fix. A spinner that never ends fails Explicit.

### Change detection

Angular 22 makes a component without `changeDetection` OnPush. Remove `ChangeDetectionStrategy.Eager` only when everything its template reads is a signal, an input, or a pipe on those. An impure pipe or a structural directive that reads signals counts as a signal. Reactive-forms state (`fg.value`, `control.invalid`) does not. Convert the state first, then remove Eager, then click through the app. A plain field set in a subscribe stops updating the screen silently.

Scaffolding forms are signal forms in courses that come after `signal-forms` in `courses/deck.json`. Take `edit-playground-modal` and `playground-fields` from the reference course, without the parts this app doesn't have. Courses before it keep reactive forms with `Eager`, because students haven't seen signal forms yet.

Signal APIs (`signal`, `computed`, `effect`, `input()`) are in every course, including those before `signals`: they are Angular 22's defaults. A course before `signals` that asks students to write one shows it on a theory slide first.

Zone change detection stays (`provideZoneChangeDetection()`), unless the course teaches zoneless.

### Templates

- `@if`, `@for`, `@switch`. No `*ngIf`, `*ngFor`, `[ngSwitch]`, no `CommonModule`. The one exception is a custom structural directive the course teaches, because Angular has no custom `@` blocks.
- `track playground.id`, never the object or `$index`.
- `@if (playground(); as playground)` to hand a child a non-null value.
- Signals read with `()`. No `async` pipe in scaffolding.
- Self-closing tags for components: `<loop-footer [playground]="playground"/>`.
- `host: {}` metadata, not `@HostBinding`/`@HostListener`.
- A template ref over `$any($event.target)`: `<input #input (input)="text.set(input.value)">`.

### Types

- Our own types use `undefined`, not `null`. Framework nulls stay (`FormControl<string | null>`).
- No `any`. `TemplateRef<unknown>`, or a typed context with `static ngTemplateContextGuard`.
- No non-null `!`. Use `input.required()` or narrow with `@if`/`if`.

### Files and metadata

- No `standalone: true`, no `standalone: false`, no NgModules.
- `styleUrl`, not `styleUrls`. Inline `template` for small components.
- File suffixes stay (`.component.ts`, `.directive.ts`, `.pipe.ts`). `angular.json` pins them, and the CLI commands on the slides depend on it.
- `@Injectable({ providedIn: 'root' })`, selector prefix `loop-` (also `loop-leaflet`).
- `angular.json` sets `"skipTests": true` on every schematic except `module`, as in `signals`. CLI commands on slides then have no `--skip-tests`. The `unit-test` course is the exception.
- UI text is English: labels, buttons, fallbacks, loading rows. Place names and the playground data (`copenhagen.json`) stay Danish.
- Barrels: `index.ts` with `export * from './…';`, and imports go through the barrels that exist (`'../pipe'`, `'../service'`). An exercise does not add a barrel only for this; the student imports the file directly.
- `imports: []` has one item per line with a trailing comma when an exercise adds to it, so the exercise diff is pure additions.
- `main.ts` is `bootstrapApplication` with `provideZoneChangeDetection()`, `provideHttpClient(withXhr())` and the providers the app uses. No `enableProdMode`, no `importProvidersFrom` of modules nothing imports.
- Module-level helpers are `const` arrows. Constants are `UPPER_CASE`.
- No dead code, no debug `console.log`. A `console` line the exercise asks for is not debug.

## Same code in every step

A convention pass changes `step-1` to `step-5` identically, including formatting, import order and `imports: []` order. Check it:

```bash
diff -r courses/<course>/step-N/src courses/<course>/step-(N+1)/src
```

The output is the exercise and nothing else. Re-indentation or a reordered import in that diff fails Sense.

## Slides follow the code

A slide snippet has the same tokens as the solution file (SKILL.md, Snippets). When the code changes, the snippet changes with it. A slide that shows the old form on purpose (legacy code students meet at work) says so in its title or warning, and its snippet still compiles.
