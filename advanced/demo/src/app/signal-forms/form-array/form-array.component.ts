import { ChangeDetectionStrategy, Component, effect, signal } from '@angular/core';
import { applyEach, email, form, FormField } from '@angular/forms/signals';

interface Contact {
  emailAddresses: string[];
}

@Component({
  selector: 'loop-form-array',
  templateUrl: './form-array.component.html',
  styleUrls: ['./form-array.component.scss'],
  imports: [FormField],
})
export class FormArrayComponent {

  model = signal<Contact>({ emailAddresses: ['flemming.bregnvig@lundogbendsen.dk'] });
  form = form(this.model, p => {
    applyEach(p.emailAddresses, address => email(address));
  });

  logger = effect(() => console.log(this.model().emailAddresses));

  addEmail(value: string) {
    this.model.update(contact => ({ ...contact, emailAddresses: [...contact.emailAddresses, value] }));
  }

  save() {
    console.log(this.model());
  }

}
