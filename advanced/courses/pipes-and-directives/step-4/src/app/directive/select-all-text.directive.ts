import { Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[loopSelectAllText]',
  host: {
    '(focus)': 'onFocus()'
  }
})
export class SelectAllTextDirective {

  #elementRef = inject(ElementRef<HTMLInputElement>);

  protected onFocus() {
    this.#elementRef.nativeElement.select();
  }

}
