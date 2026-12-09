import { Injectable, signal } from '@angular/core';

export const ROLES = ['anonymous', 'user', 'admin'] as const;
export type Role = typeof ROLES[number];

@Injectable({ providedIn: 'root' })
export class UserService {

  #role = signal<Role>('anonymous');

  role = this.#role.asReadonly();

  setRole(role: Role) {
    this.#role.set(role);
  }

  isInRole(role: Role): boolean {
    return ROLES.indexOf(this.#role()) >= ROLES.indexOf(role);
  }

}
