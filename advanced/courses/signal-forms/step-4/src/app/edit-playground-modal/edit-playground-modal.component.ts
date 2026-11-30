import { Component, effect, inject, signal } from '@angular/core';
import { apply, form, FormField, validateHttp } from '@angular/forms/signals';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { EditPlaygroundControlComponent, PlaygroundForm, playgroundSchema } from '../edit-playground-control/edit-playground-control.component';
import { Playground } from '../model';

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
  protected title = '';

  #model = signal<PlaygroundForm>({ name: '', description: '', addressDescription: '' });
  protected editControl = form(this.#model, p => {
    apply(p, playgroundSchema);
    validateHttp(p.name, {
      request: () => 'assets/copenhagen.json',
      onSuccess: (playgrounds: Playground[], { value }) =>
        playgrounds.some(({ name }) =>
          name === value() && name !== this.title)
          ? { kind: 'nonUnique' } : undefined,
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

  protected save() {
    this.modal.close(this.#model());
  }

}
