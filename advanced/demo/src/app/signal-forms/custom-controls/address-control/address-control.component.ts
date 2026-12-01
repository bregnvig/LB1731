import { Component, input, model, output } from '@angular/core';
import { form, FormField, FormValueControl, transformedValue } from '@angular/forms/signals';
import { Address, emptyAddress } from '../address.model';

const ZIP = /^[1-9][0-9]{3}$/;

@Component({
  selector: 'loop-address-control',
  templateUrl: './address-control.component.html',
  styleUrls: ['./address-control.component.scss'],
  imports: [FormField],
})
export class AddressControlComponent implements FormValueControl<Address> {

  value = model<Address>(emptyAddress); // writeValue + registerOnChange
  disabled = input(false);             // setDisabledState
  touch = output<void>();              // registerOnTouched

  // The control knows what a zip looks like: every parent gets this error, no apply() needed
  protected address = transformedValue(this.value, {
    parse: (address: Address) => ({
      value: address,
      error: !address.zip || ZIP.test(address.zip)
        ? undefined : { kind: 'zip' },
    }),
    // ngModel writes null first
    format: (address: Address) => address ?? emptyAddress,
  });

  protected form = form(this.address);

}
