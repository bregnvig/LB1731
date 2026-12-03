import { Component, effect, signal } from '@angular/core';
import { apply, disabled, form, FormField, required } from '@angular/forms/signals';
import { ErrorMessageComponent } from '../validators/validators.component';
import { AddressFormComponent, addressSchema } from './address-form/address-form.component';
import { Address, emptyAddress } from './address.model';
import { CprControlComponent } from './cpr-control/cpr-control.component';

interface Owner {
  isCompany: boolean;
  name: string;
  cpr: string;
  homeAddress: Address;
  workAddress: Address;
}

@Component({
  selector: 'loop-custom-controls',
  templateUrl: './custom-controls.component.html',
  styleUrl: './custom-controls.component.scss',
  imports: [FormField, CprControlComponent, AddressFormComponent, ErrorMessageComponent],
})
export class CustomControlsComponent {

  model = signal<Owner>({
    isCompany: false,
    name: '',
    cpr: '',
    homeAddress: emptyAddress,
    workAddress: { street: 'Kristianiagade', streetNumber: '1', floor: '1', zip: '2100', city: 'København Ø' },
  });

  form = form(this.model, p => {
    required(p.name);
    // The parent rules what depends on where the control is used
    required(p.cpr);
    disabled(p.cpr, ({ valueOf }) => valueOf(p.isCompany));
    // The address sub-form exports its rules, the parent applies them
    apply(p.homeAddress, addressSchema);
    apply(p.workAddress, addressSchema);
    required(p.homeAddress.street);
    disabled(p.homeAddress, ({ valueOf }) => valueOf(p.isCompany));
  });

  logger = effect(() => console.log(this.model()));

}
