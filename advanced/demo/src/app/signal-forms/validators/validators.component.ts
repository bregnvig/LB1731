import { JsonPipe } from '@angular/common';
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { FieldTree, form, FormField, pattern, required, validate, validateHttp } from '@angular/forms/signals';

// The zip codes the lookup knows, served by the demo app (src/assets/signal-forms/zips.json)
const ZIPS = 'assets/signal-forms/zips.json';
type Zips = Record<string, string>;

interface Person {
  name: string;
  zipAndCity: {
    zip: string;
    city: string;
  };
}

@Component({
  selector: 'loop-error-message',
  imports: [JsonPipe],
  template: `
    @if (field()().touched() && kinds().length) {
      <div class="error">{{ kinds() | json }}</div>
    }
  `,
  styles: `
    @import "src/scss/variables";

    // An inline field error, not a banner: red text with a marker, under the field
    .error {
      display: flex;
      gap: .5rem;
      margin-top: .5rem;
      padding: .375rem .75rem;
      border-radius: $border-radius-sm;
      background: rgba($red, .08);
      color: #b81a2e;
      font-family: $font-family-monospace;
      font-size: .8125rem;

      &::before {
        content: "!";
        display: grid;
        place-items: center;
        flex: none;
        width: 1.125rem;
        height: 1.125rem;
        border-radius: 50%;
        background: $red;
        color: $white;
        font-weight: 700;
        font-size: .75rem;
      }
    }
  `,
})
export class ErrorMessageComponent {
  field = input.required<FieldTree<unknown>>();
  // errors(): this field only. errorSummary(): this field and every field inside it
  summary = input(false, { transform: booleanAttribute });
  kinds = computed(() => (this.summary() ? this.field()().errorSummary() : this.field()().errors()).map(({ kind, message }) => message ? { kind, message } : { kind }));
}

@Component({
  selector: 'loop-validators',
  templateUrl: './validators.component.html',
  styleUrl: './validators.component.scss',
  imports: [FormField, ErrorMessageComponent],
})
export class ValidatorsComponent {

  model = signal<Person>({ name: '', zipAndCity: { zip: '', city: '' } });
  form = form(this.model, p => {
    required(p.name);
    pattern(p.zipAndCity.zip, /^[1-9][0-9]{3}$/);
    // Runs only when the zip passes its sync validators: no "!control.errors &&" needed
    validateHttp(p.zipAndCity.zip, {
      request: ctx => ctx.value() ? ZIPS : undefined,
      debounce: 500,
      onSuccess: (zips: Zips, ctx) => zips[ctx.value()]
        ? undefined : { kind: 'nonExistingZip' },
      onError: () => ({ kind: 'zipLookupFailed' }),
    });
    // Cross-field: a validator on the group reads both fields
    validate(p.zipAndCity, ({ value, stateOf }) =>
      stateOf(p.zipAndCity.zip).valid()
        && value().zip && !value().city
        ? { kind: 'required', message: 'city' }
        : undefined);
  });

  status() {
    const state = this.form();
    return state.pending() ? 'PENDING' : state.invalid() ? 'INVALID' : 'VALID';
  }

  log() {
    console.log(this.model());
  }
}
