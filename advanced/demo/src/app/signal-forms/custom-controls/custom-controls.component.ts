import { ChangeDetectionStrategy, Component, effect, signal } from '@angular/core';
import { apply, disabled, form, FormField, required } from '@angular/forms/signals';
import { ErrorMessageComponent } from '../validators/validators.component';
import { AddressControlComponent, addressSchema } from './address-control/address-control.component';
import { Address, emptyAddress } from './address.model';

interface Owner {
  isCompany: boolean;
  name: string;
  homeAddress: Address;
  workAddress: Address;
}

@Component({
  selector: 'loop-custom-controls',
  templateUrl: './custom-controls.component.html',
  styleUrl: './custom-controls.component.scss',
  imports: [FormField, AddressControlComponent, ErrorMessageComponent],
})
export class CustomControlsComponent {

  model = signal<Owner>({
    isCompany: false,
    name: '',
    homeAddress: emptyAddress,
    workAddress: { street: 'Kristianiagade', streetNumber: '1', floor: '1', zip: '2100', city: 'København Ø' },
  });

  form = form(this.model, p => {
    required(p.name);
    // The control knows what a zip looks like, the parent decides what is required
    apply(p.homeAddress, addressSchema);
    apply(p.workAddress, addressSchema);
    required(p.homeAddress.street);
    disabled(p.homeAddress, ({ valueOf }) => valueOf(p.isCompany));
  });

  logger = effect(() => console.log(this.model()));

}
