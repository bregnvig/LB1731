import { Component, input } from '@angular/core';
import { FieldTree, FormField, pattern, schema } from '@angular/forms/signals';
import { Address } from '../address.model';

// The rules every address has, wherever it is used. The parent applies them
export const addressSchema = schema<Address>(a => {
  pattern(a.zip, /^[1-9][0-9]{3}$/);
});

// Not a FormValueControl: it gets the parent's field, not a value,
// so there is one form and the parent's rules reach these inputs
@Component({
  selector: 'loop-address-form',
  templateUrl: './address-form.component.html',
  styleUrls: ['./address-form.component.scss'],
  imports: [FormField],
})
export class AddressFormComponent {

  fields = input.required<FieldTree<Address>>();

}
