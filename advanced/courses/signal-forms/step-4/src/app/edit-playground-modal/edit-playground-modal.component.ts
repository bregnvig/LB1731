import { Component, effect, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { apply, form, FormField, validateAsync } from '@angular/forms/signals';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { first, map } from 'rxjs/operators';
import { EditPlaygroundControlComponent, PlaygroundForm, playgroundSchema } from '../edit-playground-control/edit-playground-control.component';
import { Playground } from '../model';
import { PlaygroundService } from '../service';

@Component({
  selector: 'loop-edit-playground-modal',
  templateUrl: './edit-playground-modal.component.html',
  styleUrl: './edit-playground-modal.component.scss',
  imports: [FormField, EditPlaygroundControlComponent],
})
export class EditPlaygroundModalComponent {

  static open(modal: NgbModal, playground: Playground): Promise<PlaygroundForm> {
    const ref = modal.open(EditPlaygroundModalComponent);
    (ref.componentInstance as EditPlaygroundModalComponent).initialize(playground);
    return ref.result;
  }

  protected modal = inject(NgbActiveModal);
  #service = inject(PlaygroundService);
  protected title = '';

  #model = signal<PlaygroundForm>({ name: '', description: '', addressDescription: '' });
  protected editControl = form(this.#model, p => {
    apply(p, playgroundSchema);
    validateAsync(p.name, {
      params: ({ value }) => value(),
      factory: name => rxResource({ params: name,
        stream: r => this.#isTaken(r.params) }),
      onSuccess: taken =>
        taken ? { kind: 'nonUnique' } : undefined,
      onError: () => undefined,
    });
  });

  constructor() {
    effect(() => console.log(this.#model()));
  }

  initialize({ name, description = '', addressDescription = '' }: Playground) {
    this.title = name;
    this.#model.set({ name, description, addressDescription });
  }

  #isTaken(name: string) {
    return this.#service.playgrounds$.pipe(
      first(),
      map(playgrounds => playgrounds.some(p =>
        p.name === name
        && p.name !== this.title)),
    );
  }

  protected save() {
    this.modal.close(this.#model());
  }

}
