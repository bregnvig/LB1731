import { Component, effect, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CprControlComponent } from '../custom-controls/cpr-control/cpr-control.component';

@Component({
  selector: 'loop-interop',
  templateUrl: './interop.component.html',
  styleUrl: '../custom-controls/custom-controls.component.scss',
  imports: [ReactiveFormsModule, FormsModule, CprControlComponent],
})
export class InteropComponent {

  // Reactive forms: the signal forms control with formControlName, no ControlValueAccessor
  reactive = new FormGroup({
    cpr: new FormControl('', { nonNullable: true }),
  });

  // Template-driven forms: the same control with ngModel
  cpr = signal('');

  constructor() {
    this.reactive.valueChanges.pipe(takeUntilDestroyed()).subscribe(value =>
      console.log('formControlName', value.cpr));
    effect(() => console.log('ngModel', this.cpr()));
  }

}
