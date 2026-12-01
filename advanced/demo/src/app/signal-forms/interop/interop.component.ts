import { Component, effect, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AddressControlComponent } from '../custom-controls/address-control/address-control.component';
import { Address, emptyAddress } from '../custom-controls/address.model';

@Component({
  selector: 'loop-interop',
  templateUrl: './interop.component.html',
  styleUrl: '../custom-controls/custom-controls.component.scss',
  imports: [ReactiveFormsModule, FormsModule, AddressControlComponent],
})
export class InteropComponent {

  // Reactive forms: the signal forms control with formControlName, no ControlValueAccessor
  reactive = new FormGroup({
    home: new FormControl<Address>(emptyAddress, { nonNullable: true }),
  });

  // Template-driven forms: the same control with ngModel
  work = signal<Address>(emptyAddress);

  constructor() {
    this.reactive.valueChanges.pipe(takeUntilDestroyed()).subscribe(value =>
      console.log('formControlName', value.home));
    effect(() => console.log('ngModel', this.work()));
  }

}
