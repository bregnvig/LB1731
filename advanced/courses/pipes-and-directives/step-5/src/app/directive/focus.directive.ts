import { Directive, ElementRef, inject, input, OnInit } from '@angular/core';

@Directive({
  selector: '[loopFocus]',
})
export class FocusDirective implements OnInit {

  loopFocus = input(true);

  #element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  ngOnInit(): void {
    if (this.loopFocus()) {
      this.#element.focus();
    }
  }

}
