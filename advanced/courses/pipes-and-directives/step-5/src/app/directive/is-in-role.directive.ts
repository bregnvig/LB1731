import { computed, Directive, effect, inject, input, TemplateRef, ViewContainerRef } from '@angular/core';
import { AuthService, Role } from '../service';

@Directive({
  selector: '[loopIsInRole]',
})
export class IsInRoleDirective {

  loopIsInRole = input.required<Role>();

  #container = inject(ViewContainerRef);
  #template = inject(TemplateRef<unknown>);
  #auth = inject(AuthService);
  #show = computed(() => this.#auth.isInRole(this.loopIsInRole()));

  constructor() {
    effect(() => {
      if (this.#show()) {
        this.#container.createEmbeddedView(this.#template);
      } else {
        this.#container.clear();
      }
    });
  }
}
