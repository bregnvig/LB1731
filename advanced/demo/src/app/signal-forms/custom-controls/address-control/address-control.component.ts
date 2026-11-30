import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { form, FormField, FormValueControl, pattern, schema } from '@angular/forms/signals';
import { Address } from '../address.model';

// What the control knows: what a valid zip looks like. The parent applies it with apply()
export const addressSchema =
  schema<Address>(p => {
    pattern(p.zip, /^[1-9][0-9]{3}$/);
  });

@Component({
  selector: 'loop-address-control',
  templateUrl: './address-control.component.html',
  styleUrls: ['./address-control.component.scss'],
  imports: [FormField],
})
export class AddressControlComponent implements FormValueControl<Address> {

  value = model.required<Address>();   // writeValue + registerOnChange
  disabled = input(false);             // setDisabledState
  touch = output<void>();              // registerOnTouched

  form = form(this.value, addressSchema);

}
