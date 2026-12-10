import { computed, Directive, effect, inject, input, TemplateRef, ViewContainerRef } from '@angular/core';
import { Role, UserService } from './user.service';

interface IsInRoleContext {
  role: Role;
}

@Directive({
  selector: '[loopIsInRole]'
})
export class IsInRoleDirective {

  loopIsInRole = input.required<Role>();
  loopIsInRoleElse = input<TemplateRef<IsInRoleContext>>();

  #template = inject<TemplateRef<IsInRoleContext>>(TemplateRef);
  #container = inject(ViewContainerRef);
  #userService = inject(UserService);

  #shownTemplate = computed(() => this.#userService.isInRole(this.loopIsInRole()) ? this.#template : this.loopIsInRoleElse());

  constructor() {
    effect(() => {
      const template = this.#shownTemplate();
      const role = this.#userService.role();
      this.#container.clear();
      if (template) {
        this.#container.createEmbeddedView(template, { role });
      }
    });
  }

  static ngTemplateContextGuard(_directive: IsInRoleDirective, context: unknown): context is IsInRoleContext {
    return true;
  }

}
