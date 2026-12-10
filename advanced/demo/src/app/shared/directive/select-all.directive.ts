import { Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[selectAll]',
  host: {
    '(focus)': 'onFocus()'
  }
})
export class SelectAllDirective {

  #input = inject<ElementRef<HTMLInputElement>>(ElementRef).nativeElement;

  protected onFocus() {
    this.#input.select();
  }

}
