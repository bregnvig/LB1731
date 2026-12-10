import { Injectable, signal } from '@angular/core';

export type Role = 'anonymous' | 'admin';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  #role = signal<Role>('anonymous');

  setRole(role: Role) {
    this.#role.set(role);
  }

  isInRole(role: Role): boolean {
    return role === 'anonymous' || this.#role() === 'admin';
  }
}
