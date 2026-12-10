import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap';
import { FocusEmptyDirective } from '../../../shared/directive/focus-empty.directive';

@Component({
  selector: 'loop-focus-empty',
  templateUrl: './focus-empty.component.html',
  styleUrl: './focus-empty.component.scss',
  imports: [ReactiveFormsModule, NgbAlert, FocusEmptyDirective]
})
export class FocusEmptyComponent {

  protected fg = inject(FormBuilder).group({
    first: ['', Validators.required],
    last: ['', Validators.required],
    age: [null as number | null],
  });
  protected submitted = signal(false);

  protected submit() {
    this.submitted.set(this.fg.valid);
    setTimeout(() => this.submitted.set(false), 1000);
    this.fg.markAllAsTouched();
  }

}
