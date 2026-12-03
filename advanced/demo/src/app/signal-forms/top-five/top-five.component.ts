import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, effect, signal } from '@angular/core';
import { disabled, email, form, FormField, required } from '@angular/forms/signals';

interface Person {
  name: string;
  email: string;
}

@Component({
  selector: 'loop-top-five',
  templateUrl: './top-five.component.html',
  styleUrls: ['./top-five.component.scss'],
  imports: [FormField, JsonPipe],
})
export class TopFiveComponent {

  emailDisabled = signal(false);

  model = signal<Person>({ name: '', email: '' });
  form = form(this.model, p => {
    required(p.name);
    required(p.email);
    email(p.email);
    disabled(p.email, () => this.emailDisabled());
  });

  // What valueChanges was: the model is a signal, so read it in an effect
  logger = effect(() => console.log(this.model()));

  set(name: string, email: string) {
    this.model.set({ name, email });
  }

  reset(name: string, email: string) {
    this.form().reset({ name, email });
  }

  kinds(errors: { kind: string }[]) {
    return errors.map(e => e.kind).join(', ') || '[]';
  }

  toggleDisabled() {
    this.emailDisabled.update(disabled => !disabled);
  }

}
