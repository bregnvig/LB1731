import { Directive, ElementRef, inject, input, OnInit } from '@angular/core';

@Directive({
  selector: '[loopFocus]',
})
export class FocusDirective implements OnInit {

  loopFocus = input(true);

  #elementRef = inject(ElementRef<HTMLElement>);

  ngOnInit(): void {
    if (this.loopFocus()) {
      this.#elementRef.nativeElement.focus();
    }
  }

}
