import { Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: 'form[focusEmpty]',
  host: {
    '(submit)': 'onFormSubmit()'
  }
})
export class FocusEmptyDirective {

  #form = inject<ElementRef<HTMLFormElement>>(ElementRef).nativeElement;

  protected onFormSubmit() {
    this.#form.querySelector<HTMLInputElement>('input.ng-invalid:not([value]):not([value=""])')?.focus();
  }

}
