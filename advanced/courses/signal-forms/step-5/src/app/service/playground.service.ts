import { httpResource } from '@angular/common/http';
import { Injectable, computed, signal } from '@angular/core';
import { Playground } from '../model';

@Injectable({
  providedIn: 'root'
})
export class PlaygroundService {

  #loaded = httpResource<Playground[]>(() => 'assets/copenhagen.json', { defaultValue: [] });
  #altered = signal<Playground[]>([]);

  readonly playgrounds = computed(() =>
    this.#loaded.value().map(p => this.#altered().find(({ id }) => id === p.id) ?? p));

  update(playground: Playground) {
    console.log('Saving', playground);
    this.#altered.update(altered => [...altered.filter(p => p.id !== playground.id), playground]);
  }
}
