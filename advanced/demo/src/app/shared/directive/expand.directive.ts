import { booleanAttribute, Directive, ElementRef, inject, input, signal } from '@angular/core';

@Directive({
  selector: '[loopExpand]',
  host: {
    '[style.transition]': '"all .2s"',
    '[style.width.px]': 'width()',
    '(focus)': 'onFocus()',
    '(blur)': 'onBlur()',
  }
})
export class ExpandDirective {

  loopExpand = input<boolean, boolean | string>(false, { transform: booleanAttribute });

  #element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected width = signal<number | undefined>(undefined);

  protected onFocus() {
    if (this.loopExpand()) {
      this.width.set(this.#element.offsetWidth + 160);
    }
  }

  protected onBlur() {
    if (this.loopExpand()) {
      this.width.set(this.#element.offsetWidth - 160);
    }
  }

}
